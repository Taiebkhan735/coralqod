import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { name, email, password } = (await req.json()) as {
      name?: string;
      email?: string;
      password?: string;
    };

    if (!email || !password || password.length < 6) {
      return NextResponse.json(
        { error: 'Valid email and password (6+ chars) are required.' },
        { status: 400 }
      );
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ ok: true, mode: 'demo', email });
    }

    const cleanEmail = email.toLowerCase().trim();
    const exists = await prisma.user.findUnique({ where: { email: cleanEmail } });
    if (exists) {
      return NextResponse.json({ error: 'Account already exists.' }, { status: 409 });
    }

    const user = await prisma.user.create({
      data: {
        name: name?.trim() || 'Grower',
        email: cleanEmail,
        passwordHash: hashPassword(password),
        role: 'USER',
      },
    });

    return NextResponse.json({ ok: true, userId: user.id });
  } catch (err) {
    console.error('Register error:', err);
    return NextResponse.json({ error: 'Registration failed.' }, { status: 500 });
  }
}
