import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const DEMO_COUPONS: Record<string, number> = {
  HARVEST20: 20,
  SEEDLING10: 10,
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = (searchParams.get('code') || '').trim().toUpperCase();

  if (!code) {
    return NextResponse.json({ valid: false, message: 'Code is required.' });
  }

  if (!process.env.DATABASE_URL) {
    const percentOff = DEMO_COUPONS[code];
    if (percentOff) {
      return NextResponse.json({ valid: true, code, percentOff });
    }
    return NextResponse.json({ valid: false, message: 'Invalid or expired promo code.' });
  }

  try {
    const coupon = await prisma.coupon.findUnique({ where: { code } });
    if (!coupon || !coupon.active) {
      return NextResponse.json({ valid: false, message: 'Invalid or inactive coupon.' });
    }
    if (coupon.expiresAt && coupon.expiresAt < new Date()) {
      return NextResponse.json({ valid: false, message: 'Coupon has expired.' });
    }
    if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) {
      return NextResponse.json({ valid: false, message: 'Coupon usage limit reached.' });
    }
    return NextResponse.json({ valid: true, code: coupon.code, percentOff: coupon.percentOff });
  } catch {
    const percentOff = DEMO_COUPONS[code];
    return percentOff
      ? NextResponse.json({ valid: true, code, percentOff })
      : NextResponse.json({ valid: false, message: 'Coupon check unavailable.' });
  }
}
