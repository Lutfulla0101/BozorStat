import { NextResponse } from 'next/server';
import demoStore from '@/lib/demoStore';
import { getSessionUser } from '@/lib/auth';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = (searchParams.get('search') || '').trim().toLowerCase();
  const category = searchParams.get('category') || 'all';
  const marketplace = searchParams.get('marketplace') || 'all';
  const sort = searchParams.get('sort') || 'score_desc';
  const trend = searchParams.get('trend') || 'all';

  let items = [...demoStore.products];

  if (search) {
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(search) ||
        p.category.toLowerCase().includes(search) ||
        p.brand.toLowerCase().includes(search) ||
        p.sku.toLowerCase().includes(search)
    );
  }

  if (category && category !== 'all') {
    items = items.filter((p) => p.category === category);
  }

  if (marketplace && marketplace !== 'all') {
    items = items.filter(
      (p) => p.primaryMarketplace === marketplace || p.listings?.some((l) => l.marketplaceId === marketplace)
    );
  }

  if (trend && trend !== 'all') {
    items = items.filter((p) => p.trendDirection === trend);
  }

  switch (sort) {
    case 'price_asc':
      items.sort((a, b) => a.currentPrice - b.currentPrice);
      break;
    case 'price_desc':
      items.sort((a, b) => b.currentPrice - a.currentPrice);
      break;
    case 'popularity':
      items.sort((a, b) => b.estimatedMonthlyOrders - a.estimatedMonthlyOrders);
      break;
    case 'trend_desc':
      items.sort((a, b) => b.trendPercent - a.trendPercent);
      break;
    case 'score_desc':
    default:
      items.sort((a, b) => b.opportunityScore - a.opportunityScore);
      break;
  }

  const categories = [...new Set(demoStore.products.map((p) => p.category))];

  return NextResponse.json({
    products: items,
    categories,
    total: items.length,
    dataNotice: 'Данные маркетплейсов',
  });
}

export async function POST(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await request.json();
  if (!body.name || !body.currentPrice || !body.category) {
    return NextResponse.json({ error: 'Заполните обязательные поля товара.' }, { status: 400 });
  }

  const newProduct = {
    id: `prod-${Date.now()}`,
    sku: body.sku || `BZ-${Date.now().toString().slice(-4)}`,
    name: String(body.name).trim(),
    category: String(body.category).trim(),
    brand: String(body.brand || 'LocalBrand').trim(),
    primaryMarketplace: body.primaryMarketplace || 'uzum',
    currentPrice: Number(body.currentPrice),
    rating: Number(body.rating || 4.7),
    reviewsCount: Number(body.reviewsCount || 24),
    estimatedMonthlyOrders: Number(body.estimatedMonthlyOrders || 150),
    trendDirection: body.trendDirection || 'up',
    trendPercent: Number(body.trendPercent || 15),
    competitionLevel: body.competitionLevel || 'medium',
    demandLevel: body.demandLevel || 'high',
    searchInterest: Number(body.searchInterest || 75),
    opportunityScore: Number(body.opportunityScore || 78),
    inStock: true,
    dataType: 'demo',
    listings: [],
    priceHistory: [],
  };

  demoStore.products.unshift(newProduct);
  return NextResponse.json({ product: newProduct }, { status: 201 });
}
