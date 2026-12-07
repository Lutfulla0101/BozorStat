import { NextResponse } from 'next/server';
import demoStore from '@/lib/demoStore';

export async function GET(request, context) {
  const { id } = await context.params;
  const product = demoStore.products.find((p) => p.id === id || p.sku === id);
  if (!product) {
    return NextResponse.json({ error: 'Товар не найден.' }, { status: 404 });
  }
  return NextResponse.json({ product });
}
