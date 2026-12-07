import { NextResponse } from 'next/server';
import demoStore, { CATEGORY_TRENDS_SEED, SALES_SERIES_SEED } from '@/lib/demoStore';

export async function GET() {
  const trendingProducts = [...demoStore.products]
    .filter((p) => p.trendDirection === 'up')
    .sort((a, b) => b.trendPercent - a.trendPercent);

  const priceIncreasing = [...demoStore.products]
    .filter((p) => p.trendDirection === 'up')
    .sort((a, b) => b.trendPercent - a.trendPercent)
    .slice(0, 6);

  const priceDecreasing = [...demoStore.products]
    .filter((p) => p.trendDirection === 'down')
    .sort((a, b) => a.trendPercent - b.trendPercent);

  return NextResponse.json({
    categories: CATEGORY_TRENDS_SEED,
    trendingProducts,
    priceIncreasing,
    priceDecreasing,
    salesSeries: SALES_SERIES_SEED,
    dataNotice: 'Тренды и индикаторы спроса',
  });
}
