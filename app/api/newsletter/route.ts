import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email?.trim()) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existing = await prisma.newsletterSubscription.findUnique({
      where: { email: normalizedEmail },
    });

    if (existing) {
      return NextResponse.json({ success: true, alreadySubscribed: true });
    }

    await prisma.newsletterSubscription.create({
      data: { email: normalizedEmail },
    });

    return NextResponse.json({ success: true, alreadySubscribed: false });
  } catch (error) {
    console.error('[NEWSLETTER]', error);
    return NextResponse.json({ error: 'Subscription failed' }, { status: 500 });
  }
}
