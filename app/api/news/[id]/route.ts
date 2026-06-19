import { NextResponse } from 'next/server';
import { getNewsBySlug } from '@/lib/db';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const news = await getNewsBySlug(id);

  if (!news) {
    return NextResponse.json({ error: 'News article not found' }, { status: 404 });
  }

  return NextResponse.json({ news });
}
