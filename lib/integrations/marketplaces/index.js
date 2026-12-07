import { createMarketplaceAdapter } from './baseAdapter';

export const uzumAdapter = createMarketplaceAdapter({
  slug: 'uzum',
  name: 'Uzum Market',
  website: 'https://uzum.uz',
  apiEnvKey: 'UZUM_API_KEY',
  commissionRateDefault: 15,
  defaultDataType: 'estimated',
});

export const olchaAdapter = createMarketplaceAdapter({
  slug: 'olcha',
  name: 'Olcha.uz',
  website: 'https://olcha.uz',
  apiEnvKey: 'OLCHA_API_KEY',
  commissionRateDefault: 12,
  defaultDataType: 'estimated',
});

export const asaxiyAdapter = createMarketplaceAdapter({
  slug: 'asaxiy',
  name: 'Asaxiy',
  website: 'https://asaxiy.uz',
  apiEnvKey: 'ASAXIY_API_KEY',
  commissionRateDefault: 11,
  defaultDataType: 'verified',
});

export const selloAdapter = createMarketplaceAdapter({
  slug: 'sello',
  name: 'Sello',
  website: 'https://sello.uz',
  apiEnvKey: 'SELLO_API_KEY',
  commissionRateDefault: 10,
  defaultDataType: 'estimated',
});

export const zoodmallAdapter = createMarketplaceAdapter({
  slug: 'zoodmall',
  name: 'ZoodMall',
  website: 'https://zoodmall.uz',
  apiEnvKey: 'ZOODMALL_API_KEY',
  commissionRateDefault: 14,
  defaultDataType: 'estimated',
});

export const wildberriesAdapter = createMarketplaceAdapter({
  slug: 'wildberries',
  name: 'Wildberries',
  website: 'https://wildberries.uz',
  apiEnvKey: 'WB_API_KEY',
  commissionRateDefault: 18,
  defaultDataType: 'estimated',
});

export const ozonAdapter = createMarketplaceAdapter({
  slug: 'ozon',
  name: 'Ozon',
  website: 'https://ozon.uz',
  apiEnvKey: 'OZON_API_KEY',
  commissionRateDefault: 16,
  defaultDataType: 'estimated',
});

export const listeeAdapter = createMarketplaceAdapter({
  slug: 'listee',
  name: 'Listee',
  website: 'https://listee.uz',
  apiEnvKey: 'LISTEE_API_KEY',
  commissionRateDefault: 12,
  defaultDataType: 'estimated',
});

export const MARKETPLACE_ADAPTERS = {
  uzum: uzumAdapter,
  olcha: olchaAdapter,
  asaxiy: asaxiyAdapter,
  sello: selloAdapter,
  zoodmall: zoodmallAdapter,
  wildberries: wildberriesAdapter,
  ozon: ozonAdapter,
  listee: listeeAdapter,
};

export function getAllMarketplacesMetadata() {
  return Object.values(MARKETPLACE_ADAPTERS).map((adapter) => adapter.getMetadata());
}

export function getMarketplaceAdapter(slug) {
  return MARKETPLACE_ADAPTERS[slug] || null;
}
