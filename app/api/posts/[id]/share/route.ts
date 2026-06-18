import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;

    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    await prisma.post.update({
      where: { id },
      data: { shares: { increment: 1 } },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[POST SHARE]', error);
    return NextResponse.json({ error: 'Failed to share post' }, { status: 500 });
  }
}
