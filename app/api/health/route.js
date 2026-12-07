import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';

export async function GET() {
  const { connected } = await connectDB();
  return NextResponse.json({
    ok: true,
    service: 'BozorStat API',
    database: connected ? 'mongodb' : 'demo-in-memory',
    timestamp: new Date().toISOString(),
  });
}
