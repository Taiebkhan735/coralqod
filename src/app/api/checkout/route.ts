import { NextResponse } from 'next/server';
import { CORAL_APPS, GREENHOUSE_PASS_PLANS, getAppBySlug } from '@/lib/apps-data';
import { createDownloadToken, generateLicenseKey } from '@/lib/license';
import { sendOrderConfirmationEmail } from '@/lib/email';
import { stripe } from '@/lib/stripe';
import { createLocalGatewaySession } from '@/lib/payment-adapters';
import { prisma } from '@/lib/prisma';

const DEMO_COUPONS: Record<string, number> = {
  HARVEST20: 20,
  SEEDLING10: 10,
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      customerEmail?: string;
      customerName?: string;
      couponCode?: string;
      gateway?: 'stripe' | 'sslcommerz' | 'bkash';
      items?: { slug: string; tier: 'standard' | 'team'; quantity: number }[];
    };

    if (!body.customerEmail || !body.items || body.items.length === 0) {
      return NextResponse.json({ error: 'Email and cart items are required.' }, { status: 400 });
    }

    const resolvedItems = body.items
      .map((item) => {
        const app = getAppBySlug(item.slug);
        if (app) {
          return {
            slug: app.slug,
            name: `${app.name} (CoralQod License)`,
            tagline: app.tagline,
            tier: item.tier || 'standard',
            quantity: Math.max(1, item.quantity || 1),
            unitPrice: app.priceCents,
            appsToLicense: [app],
          };
        }

        const passPlan =
          GREENHOUSE_PASS_PLANS[item.slug as keyof typeof GREENHOUSE_PASS_PLANS];
        if (passPlan) {
          return {
            slug: passPlan.slug,
            name: passPlan.name,
            tagline: passPlan.tagline,
            tier: 'team' as const,
            quantity: Math.max(1, item.quantity || 1),
            unitPrice: passPlan.priceCents,
            appsToLicense: CORAL_APPS,
          };
        }

        return null;
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (resolvedItems.length === 0) {
      return NextResponse.json({ error: 'No valid applications in cart.' }, { status: 400 });
    }

    const subtotalCents = resolvedItems.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const code = (body.couponCode || '').trim().toUpperCase();
    let discountPercent = DEMO_COUPONS[code] || 0;

    if (process.env.DATABASE_URL && code) {
      const dbCoupon = await prisma.coupon.findUnique({ where: { code } }).catch(() => null);
      if (dbCoupon?.active) discountPercent = dbCoupon.percentOff;
    }

    const discountCents = Math.round((subtotalCents * discountPercent) / 100);
    const totalCents = Math.max(100, subtotalCents - discountCents);
    const invoiceNumber = `INV-${Date.now().toString().slice(-6)}`;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const gateway = body.gateway || 'stripe';

    // Generate preview licenses for immediate demo/local fulfillment
    const orderId = `ord_${Date.now()}`;
    const seenSlugs = new Set<string>();
    const licenses = resolvedItems
      .flatMap((item) => item.appsToLicense)
      .filter((app) => {
        if (seenSlugs.has(app.slug)) return false;
        seenSlugs.add(app.slug);
        return true;
      })
      .map((app) => {
        const licenseKey = generateLicenseKey(app.slug, orderId);
        const token = createDownloadToken(app.slug, licenseKey);
        return {
          appName: app.name,
          slug: app.slug,
          licenseKey,
          downloadUrl: `/api/downloads/${app.slug}?token=${encodeURIComponent(token)}`,
        };
      });

    // Local gateway path (SSLCommerz / bKash)
    if (gateway === 'sslcommerz' || gateway === 'bkash') {
      const session = await createLocalGatewaySession(gateway, {
        orderId,
        invoiceNumber,
        amountCents: totalCents,
        customerEmail: body.customerEmail,
        successUrl: `${siteUrl}/checkout/success?invoice=${invoiceNumber}`,
        cancelUrl: `${siteUrl}/checkout`,
      });
      return NextResponse.json({
        url: session.redirectUrl,
        orderPreview: {
          invoiceNumber,
          customerEmail: body.customerEmail,
          totalCents,
          licenses,
        },
      });
    }

    // Live Stripe Checkout when STRIPE_SECRET_KEY is configured
    if (stripe) {
      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        customer_email: body.customerEmail,
        line_items: resolvedItems.map((item) => ({
          quantity: item.quantity,
          price_data: {
            currency: 'usd',
            unit_amount: Math.round(item.unitPrice * (1 - discountPercent / 100)),
            product_data: {
              name: item.name,
              description: item.tagline,
            },
          },
        })),
        metadata: {
          invoiceNumber,
          customerName: body.customerName || '',
          slugs: resolvedItems.map((i) => i.slug).join(','),
        },
        success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${siteUrl}/checkout`,
      });

      return NextResponse.json({ url: session.url });
    }

    // Instant sandbox fulfillment when Stripe keys are not set yet
    await sendOrderConfirmationEmail({
      to: body.customerEmail,
      customerName: body.customerName,
      invoiceNumber,
      totalCents,
      items: licenses.map((l) => ({
        name: l.appName,
        licenseKey: l.licenseKey,
        downloadUrl: `${siteUrl}${l.downloadUrl}`,
      })),
    });

    return NextResponse.json({
      url: '/checkout/success',
      orderPreview: {
        invoiceNumber,
        customerEmail: body.customerEmail,
        totalCents,
        licenses,
      },
    });
  } catch (err) {
    console.error('Checkout error:', err);
    return NextResponse.json({ error: 'Unable to create checkout session.' }, { status: 500 });
  }
}
