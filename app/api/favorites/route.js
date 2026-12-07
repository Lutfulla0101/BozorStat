import { NextResponse } from 'next/server';
import demoStore from '@/lib/demoStore';
import { getSessionUser } from '@/lib/auth';

export async function GET(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const userFavs = demoStore.favorites.filter((f) => f.userId === session.sub);
  const products = userFavs
    .map((f) => {
      const prod = demoStore.products.find((p) => p.id === f.productId);
      return prod ? { ...prod, favoriteNote: f.note, favoritedAt: f.createdAt } : null;
    })
    .filter(Boolean);

  return NextResponse.json({ favorites: userFavs, products });
}

export async function POST(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await request.json();
  const productId = String(body.productId || '');
  if (!productId) {
    return NextResponse.json({ error: 'productId is required' }, { status: 400 });
  }

  const existingIdx = demoStore.favorites.findIndex((f) => f.userId === session.sub && f.productId === productId);
  if (existingIdx !== -1) {
    demoStore.favorites.splice(existingIdx, 1);
    return NextResponse.json({ favorited: false, productId });
  }

  demoStore.favorites.unshift({
    id: `fav-${Date.now()}`,
    userId: session.sub,
    productId,
    note: String(body.note || ''),
    createdAt: new Date().toISOString(),
  });
  return NextResponse.json({ favorited: true, productId }, { status: 201 });
}
