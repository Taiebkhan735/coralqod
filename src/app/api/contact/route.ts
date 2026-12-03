import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const { name, email, topic, message } = (await req.json()) as {
    name?: string;
    email?: string;
    topic?: string;
    message?: string;
  };

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
  }

  if (process.env.DATABASE_URL) {
    await prisma.contactMessage.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        topic: topic || 'General',
        message: message.trim(),
      },
    });
  }

  return NextResponse.json({ ok: true });
}
