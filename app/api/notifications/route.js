import { NextResponse } from 'next/server';
import demoStore from '@/lib/demoStore';
import { getSessionUser } from '@/lib/auth';

export async function GET(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const notifications = demoStore.notifications.filter((n) => n.userId === session.sub || session.role === 'admin');
  return NextResponse.json({ notifications });
}

export async function PATCH(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await request.json();
  if (body.markAllRead) {
    demoStore.notifications.forEach((n) => {
      if (n.userId === session.sub) n.read = true;
    });
  } else if (body.id) {
    const found = demoStore.notifications.find((n) => n.id === body.id && n.userId === session.sub);
    if (found) found.read = true;
  }
  return NextResponse.json({ ok: true });
}
