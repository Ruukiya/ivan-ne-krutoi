import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { formatPost, postInclude } from '@/app/lib/posts';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;

    const post = await prisma.post.findUnique({
      where: { id },
      include: postInclude,
    });

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    return NextResponse.json({ post: formatPost(post) });
  } catch (error) {
    console.error('[POST GET]', error);
    return NextResponse.json({ error: 'Failed to fetch post' }, { status: 500 });
  }
}
