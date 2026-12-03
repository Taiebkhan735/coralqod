import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const { email } = (await req.json()) as { email?: string };
  if (!email || !email.includes('@')) {
    return NextResponse.json({ error: 'Please enter a valid email.' }, { status: 400 });
  }

  const clean = email.toLowerCase().trim();
  if (process.env.DATABASE_URL) {
    await prisma.newsletterSubscriber.upsert({
      where: { email: clean },
      update: {},
      create: { email: clean },
    });
  }

  return NextResponse.json({
    ok: true,
    message: 'Subscribed! Watch your inbox for our next harvest.',
  });
}
