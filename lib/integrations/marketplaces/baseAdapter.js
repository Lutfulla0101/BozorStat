import demoStore from '@/lib/demoStore';

/**
 * Shared adapter factory so new marketplaces can be added uniformly
 * without duplicating filtering or data-labeling logic.
 */
export function createMarketplaceAdapter(config) {
  const { slug, name, website, apiEnvKey, commissionRateDefault, defaultDataType } = config;

  return {
    slug,
    name,
    website,
    commissionRateDefault,

    isLiveApiConfigured() {
      return Boolean(apiEnvKey && process.env[apiEnvKey]);
    },

    getMetadata() {
      const stored = demoStore.marketplaces.find((m) => m.slug === slug);
      const isLive = this.isLiveApiConfigured();
      return {
        slug,
        name,
        website,
        commissionRateDefault,
        integrationStatus: isLive ? 'connected' : stored?.integrationStatus || 'demo',
        dataType: isLive ? 'verified' : stored?.dataType || defaultDataType,
        trackedProductsCount: stored?.trackedProductsCount || 0,
        avgDeliveryFeeUzs: stored?.avgDeliveryFeeUzs || 15000,
        color: stored?.color || '#8538C8',
        lastSyncedAt: stored?.lastSyncedAt || new Date().toISOString(),
      };
    },

    async fetchProducts({ search = '', category = '' } = {}) {
      const q = search.trim().toLowerCase();
      return demoStore.products
        .filter((p) => {
          const hasListing = p.listings?.some((l) => l.marketplaceId === slug) || p.primaryMarketplace === slug;
          if (!hasListing) return false;
          if (category && category !== 'all' && p.category !== category) return false;
          if (q && !p.name.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q)) return false;
          return true;
        })
        .map((p) => {
          const listing = p.listings?.find((l) => l.marketplaceId === slug);
          return {
            ...p,
            marketplacePrice: listing?.price ?? p.currentPrice,
            marketplaceRating: listing?.rating ?? p.rating,
            marketplaceInStock: listing?.inStock ?? p.inStock,
            dataType: this.isLiveApiConfigured() ? 'verified' : listing?.dataType || p.dataType,
          };
        });
    },
  };
}
