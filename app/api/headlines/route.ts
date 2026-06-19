import { NextResponse } from 'next/server';
import { getHeadlines } from '@/lib/db';

export async function GET() {
  const headlines = await getHeadlines();

  return NextResponse.json({ headlines });
}
