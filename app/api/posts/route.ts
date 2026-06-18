import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { getUserFromRequest } from '@/app/lib/auth';
import { formatPost, postInclude } from '@/app/lib/posts';

export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      include: postInclude,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ posts: posts.map(formatPost) });
  } catch (error) {
    console.error('[POSTS GET]', error);
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const user = await getUserFromRequest(request);

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { title, content, image } = body;

    if (!title?.trim() || !content?.trim()) {
      return NextResponse.json(
        { error: 'Title and content are required' },
        { status: 400 }
      );
    }

    const post = await prisma.post.create({
      data: {
        title: title.trim(),
        content: content.trim(),
        image: image?.trim() || null,
        authorId: user.id,
      },
      include: postInclude,
    });

    return NextResponse.json({ post: formatPost(post) }, { status: 201 });
  } catch (error) {
    console.error('[POSTS POST]', error);
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}
