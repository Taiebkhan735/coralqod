import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string } | undefined)?.role;

  if (process.env.DATABASE_URL && role !== 'ADMIN') {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  const { code, percentOff } = (await req.json()) as { code?: string; percentOff?: number };
  if (!code || !percentOff) {
    return NextResponse.json({ error: 'Code and percentOff required.' }, { status: 400 });
  }

  const cleanCode = code.trim().toUpperCase();
  if (process.env.DATABASE_URL) {
    const coupon = await prisma.coupon.upsert({
      where: { code: cleanCode },
      update: { percentOff, active: true },
      create: { code: cleanCode, percentOff, active: true },
    });
    return NextResponse.json({ ok: true, coupon });
  }

  return NextResponse.json({ ok: true, coupon: { code: cleanCode, percentOff } });
}
