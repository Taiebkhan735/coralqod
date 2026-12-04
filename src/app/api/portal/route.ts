import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getServerSession(authOptions);
  const userEmail = session?.user?.email?.toLowerCase().trim();
  const userId = (session?.user as { id?: string } | undefined)?.id;

  if (!session?.user || !userEmail) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ licenses: [], orders: [] });
  }

  try {
    const [dbLicenses, dbOrders] = await Promise.all([
      prisma.license.findMany({
        where: {
          active: true,
          OR: [
            ...(userId ? [{ userId }] : []),
            { ownerEmail: { equals: userEmail, mode: 'insensitive' } },
          ],
        },
        include: {
          app: {
            select: {
              slug: true,
              name: true,
              latestVersion: true,
              platforms: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.order.findMany({
        where: {
          OR: [
            ...(userId ? [{ userId }] : []),
            { customerEmail: { equals: userEmail, mode: 'insensitive' } },
          ],
        },
        include: {
          items: {
            include: {
              app: {
                select: {
                  name: true,
                  slug: true,
                },
              },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    const licenses = dbLicenses.map((lic) => ({
      id: lic.id,
      key: lic.key,
      maxSeats: lic.maxSeats,
      app: {
        slug: lic.app.slug,
        name: lic.app.name,
        latestVersion: lic.app.latestVersion,
        platforms: lic.app.platforms,
      },
    }));

    const orders = dbOrders.map((ord) => ({
      id: ord.id,
      invoiceNumber: ord.invoiceNumber,
      appNames: ord.items.map((item) => item.app.name).join(', ') || 'CoralQod License',
      createdAt: ord.createdAt.toISOString().slice(0, 10),
      totalCents: ord.totalCents,
      status: ord.status,
    }));

    return NextResponse.json({ licenses, orders });
  } catch (err) {
    console.error('Portal fetch error:', err);
    return NextResponse.json({ error: 'Unable to load portal data.' }, { status: 500 });
  }
}
