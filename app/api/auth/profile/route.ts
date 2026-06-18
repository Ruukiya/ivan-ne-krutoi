import { NextRequest, NextResponse } from 'next/server';
import { getUserFromRequest, sanitizeUser } from '@/app/lib/auth';
import { prisma } from '@/app/lib/prisma';

export async function PUT(request: NextRequest) {
  const currentUser = await getUserFromRequest(request);

  if (!currentUser) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, avatar } = body;

    const user = await prisma.user.update({
      where: { id: currentUser.id },
      data: {
        ...(name?.trim() ? { name: name.trim() } : {}),
        ...(avatar !== undefined ? { avatar: avatar || null } : {}),
      },
    });

    return NextResponse.json({ user: sanitizeUser(user) });
  } catch (error) {
    console.error('[PROFILE UPDATE ERROR]', error);
    return NextResponse.json(
      { error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}
