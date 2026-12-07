import { NextResponse } from 'next/server';
import demoStore from '@/lib/demoStore';
import { getSessionUser } from '@/lib/auth';

export async function GET(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const items = demoStore.history.filter((h) => h.userId === session.sub || session.role === 'admin');
  return NextResponse.json({ history: items });
}

export async function POST(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await request.json();
  const entry = {
    id: `hist-${Date.now()}`,
    userId: session.sub,
    action: String(body.action || 'Просмотр аналитики'),
    target: String(body.target || ''),
    module: String(body.module || 'Dashboard'),
    details: String(body.details || ''),
    createdAt: new Date().toISOString(),
  };
  demoStore.history.unshift(entry);
  return NextResponse.json({ entry }, { status: 201 });
}
