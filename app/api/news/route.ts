import { NextResponse } from 'next/server';
import { getFeaturedNews, getNewsTeasers } from '@/lib/db';

export async function GET() {
  const [featured, teasers] = await Promise.all([
    getFeaturedNews(),
    getNewsTeasers(),
  ]);

  return NextResponse.json({
    featured,
    teasers,
  });
}
