import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { getUserFromRequest } from '@/app/lib/auth';

export async function GET(request: NextRequest) {
  const user = await getUserFromRequest(request);

  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const [users, posts, contacts, subscribers] = await Promise.all([
      prisma.user.count(),
      prisma.post.count(),
      prisma.contactMessage.count(),
      prisma.newsletterSubscription.count(),
    ]);

    const recentContacts = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    const recentSubscribers = await prisma.newsletterSubscription.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    return NextResponse.json({
      stats: { users, posts, contacts, subscribers },
      recentContacts,
      recentSubscribers,
    });
  } catch (error) {
    console.error('[ADMIN STATS]', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
