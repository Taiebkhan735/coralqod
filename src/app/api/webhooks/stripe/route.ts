import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';
import { createDownloadToken, generateLicenseKey } from '@/lib/license';
import { sendOrderConfirmationEmail } from '@/lib/email';

export async function POST(req: Request) {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ received: true, mode: 'unconfigured' });
  }

  const body = await req.text();
  const signature = headers().get('stripe-signature');
  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const customerEmail = session.customer_details?.email || session.customer_email || '';
    const invoiceNumber = session.metadata?.invoiceNumber || `INV-${Date.now().toString().slice(-6)}`;
    const slugs = (session.metadata?.slugs || '').split(',').filter(Boolean);

    if (process.env.DATABASE_URL && customerEmail) {
      const order = await prisma.order.create({
        data: {
          customerEmail,
          customerName: session.metadata?.customerName || null,
          stripeSessionId: session.id,
          status: 'PAID',
          subtotalCents: session.amount_subtotal ?? session.amount_total ?? 0,
          discountCents: 0,
          totalCents: session.amount_total ?? 0,
          invoiceNumber,
        },
      });

      const deliveredItems: { name: string; licenseKey: string; downloadUrl: string }[] = [];
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

      for (const slug of slugs) {
        const app = await prisma.appProduct.findUnique({ where: { slug } });
        if (!app) continue;
        const licenseKey = generateLicenseKey(slug, order.id);
        await prisma.license.create({
          data: {
            key: licenseKey,
            appId: app.id,
            orderId: order.id,
            ownerEmail: customerEmail,
          },
        });
        const token = createDownloadToken(slug, licenseKey);
        deliveredItems.push({
          name: app.name,
          licenseKey,
          downloadUrl: `${siteUrl}/api/downloads/${slug}?token=${encodeURIComponent(token)}`,
        });
      }

      if (deliveredItems.length > 0) {
        await sendOrderConfirmationEmail({
          to: customerEmail,
          customerName: session.metadata?.customerName,
          invoiceNumber,
          totalCents: order.totalCents,
          items: deliveredItems,
        });
      }
    }
  }

  return NextResponse.json({ received: true });
}
