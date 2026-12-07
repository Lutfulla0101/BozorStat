import { NextResponse } from 'next/server';
import demoStore from '@/lib/demoStore';
import { getSessionUser } from '@/lib/auth';

export async function GET(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const items = demoStore.competitors.filter((c) => c.userId === session.sub || session.role === 'admin');
  return NextResponse.json({ competitors: items });
}

export async function POST(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const productName = String(body.productName || '').trim();
  const sellerName = String(body.sellerName || '').trim();
  const marketplace = String(body.marketplace || 'uzum');
  const currentPrice = Number(body.currentPrice || 0);
  const targetPrice = body.targetPrice ? Number(body.targetPrice) : null;

  if (!productName || !sellerName || currentPrice <= 0) {
    return NextResponse.json({ error: 'Укажите товар, продавца и корректную цену.' }, { status: 400 });
  }

  const newCompetitor = {
    _id: `comp-${Date.now()}`,
    id: `comp-${Date.now()}`,
    userId: session.sub,
    productId: body.productId || null,
    productName,
    sellerName,
    marketplace,
    currentPrice,
    previousPrice: Math.round(currentPrice * 1.03),
    rating: Number(body.rating || 4.6),
    inStock: body.inStock !== false,
    alertOnPriceDrop: true,
    targetPrice,
    priceHistory: [
      { date: '20.11', price: Math.round(currentPrice * 1.05) },
      { date: '25.11', price: Math.round(currentPrice * 1.03) },
      { date: '01.12', price: currentPrice },
    ],
    notes: String(body.notes || 'Добавлен пользователем для мониторинга'),
    dataType: 'demo',
  };

  demoStore.competitors.unshift(newCompetitor);
  demoStore.history.unshift({
    id: `hist-${Date.now()}`,
    userId: session.sub,
    action: 'Добавлен конкурент',
    target: `${productName} (${sellerName})`,
    module: 'Competitor Tracker',
    details: `Маркетплейс: ${marketplace}, цена: ${currentPrice} UZS`,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ competitor: newCompetitor }, { status: 201 });
}

export async function DELETE(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const idx = demoStore.competitors.findIndex((c) => (c.id === id || c._id === id) && (c.userId === session.sub || session.role === 'admin'));
  if (idx === -1) {
    return NextResponse.json({ error: 'Запись не найдена.' }, { status: 404 });
  }
  demoStore.competitors.splice(idx, 1);
  return NextResponse.json({ ok: true });
}
