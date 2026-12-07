import { NextResponse } from 'next/server';
import { getAllMarketplacesMetadata, getMarketplaceAdapter } from '@/lib/integrations/marketplaces';
import demoStore from '@/lib/demoStore';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('marketplace');
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'all';

  const marketplaces = getAllMarketplacesMetadata();

  if (slug && slug !== 'all') {
    const adapter = getMarketplaceAdapter(slug);
    if (!adapter) {
      return NextResponse.json({ error: 'Маркетплейс не найден.' }, { status: 404 });
    }
    const products = await adapter.fetchProducts({ search, category });
    return NextResponse.json({ marketplaces, selected: adapter.getMetadata(), products });
  }

  return NextResponse.json({
    marketplaces,
    products: demoStore.products,
  });
}
