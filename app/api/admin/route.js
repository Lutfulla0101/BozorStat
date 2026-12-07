import { NextResponse } from 'next/server';
import demoStore, { CATEGORY_TRENDS_SEED } from '@/lib/demoStore';
import { getSessionUser } from '@/lib/auth';
import { getAllMarketplacesMetadata } from '@/lib/integrations/marketplaces';

export async function GET(request) {
  const session = await getSessionUser(request);
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Требуются права администратора.' }, { status: 403 });
  }

  const users = demoStore.users.map((u) => ({
    id: u._id || u.id,
    fullName: u.fullName,
    email: u.email,
    businessName: u.businessName,
    role: u.role,
    plan: u.plan,
    createdAt: u.createdAt,
  }));

  return NextResponse.json({
    stats: {
      totalUsers: users.length,
      totalProducts: demoStore.products.length,
      totalCompetitors: demoStore.competitors.length,
      totalAIConversations: demoStore.aiConversations.length,
    },
    users,
    categories: CATEGORY_TRENDS_SEED,
    integrations: getAllMarketplacesMetadata(),
    systemLogs: demoStore.systemLogs.slice(0, 20),
  });
}

export async function PATCH(request) {
  const session = await getSessionUser(request);
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Требуются права администратора.' }, { status: 403 });
  }

  const body = await request.json();
  if (body.action === 'update_user_plan') {
    const user = demoStore.users.find((u) => (u._id || u.id) === body.userId);
    if (!user) return NextResponse.json({ error: 'Пользователь не найден.' }, { status: 404 });
    user.plan = body.plan;
    const sub = demoStore.subscriptions.find((s) => s.userId === body.userId);
    if (sub) sub.plan = body.plan;
    demoStore.systemLogs.unshift({
      id: `log-${Date.now()}`,
      event: `Admin updated ${user.email} plan to ${body.plan}`,
      actor: session.email,
      status: 'ok',
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true });
  }

  if (body.action === 'sync_demo_dataset') {
    demoStore.marketplaces.forEach((m) => {
      m.lastSyncedAt = new Date().toISOString();
    });
    demoStore.systemLogs.unshift({
      id: `log-${Date.now()}`,
      event: 'Dataset refreshed by administrator',
      actor: session.email,
      status: 'ok',
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: 'Unknown admin action' }, { status: 400 });
}
