'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Store, Star, CheckCircle2, XCircle, ArrowUpRight } from 'lucide-react';
import LoadingSkeleton from '@/components/dashboard/LoadingSkeleton';
import EmptyState from '@/components/dashboard/EmptyState';
import { formatUZS } from '@/lib/scoring';
import { useLanguage } from '@/components/LanguageContext';
import { translateCategory, translateProductName } from '@/lib/i18nLanding';

export default function MarketplaceAnalyticsPage() {
  const { t, language } = useLanguage();
  const [marketplaces, setMarketplaces] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedMp, setSelectedMp] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams();
    if (selectedMp !== 'all') params.set('marketplace', selectedMp);
    if (selectedCategory !== 'all') params.set('category', selectedCategory);
    if (search.trim()) params.set('search', search.trim());

    fetch(`/api/marketplaces?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        setMarketplaces(data.marketplaces || []);
        setProducts(data.products || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedMp, selectedCategory, search]);

  const categories = [...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((p) => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-[#101C45]">{t.market.title}</h1>
          </div>
          <p className="text-sm text-slate-500 mt-1">{t.market.subtitle}</p>
        </div>
      </div>

      {/* Marketplace Selector Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <button
          onClick={() => setSelectedMp('all')}
          className={`rounded-2xl p-4 border text-left transition cursor-pointer ${
            selectedMp === 'all'
              ? 'bozor-gradient text-white border-transparent shadow-md'
              : 'bg-white border-slate-200 hover:border-[#8538C8]/40'
          }`}
        >
          <Store className="w-5 h-5 mb-2" />
          <p className="font-bold text-sm">{t.market.allPlatforms}</p>
          <p className={`text-[11px] mt-0.5 ${selectedMp === 'all' ? 'text-white/80' : 'text-slate-500'}`}>
            {t.market.compare5in1}
          </p>
        </button>

        {marketplaces.map((mp) => (
          <button
            key={mp.slug}
            onClick={() => setSelectedMp(mp.slug)}
            className={`rounded-2xl p-4 border text-left transition cursor-pointer ${
              selectedMp === mp.slug
                ? 'bozor-gradient text-white border-transparent shadow-md'
                : 'bg-white border-slate-200 hover:border-[#8538C8]/40'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: mp.color }} />
              <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                selectedMp === mp.slug ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
                {mp.dataType}
              </span>
            </div>
            <p className="font-bold text-sm truncate">{mp.name}</p>
            <p className={`text-[11px] mt-0.5 ${selectedMp === mp.slug ? 'text-white/80' : 'text-slate-500'}`}>
              {t.market.commissionApprox}{mp.commissionRateDefault}%
            </p>
          </button>
        ))}
      </div>

      {/* Search & Category Filter */}
      <div className="rounded-2xl bg-white p-4 border border-slate-200/80 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.market.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#8538C8]/30"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#8538C8]/30"
        >
          <option value="all">{t.common.allCategories}</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{translateCategory(cat, language)}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <LoadingSkeleton rows={4} />
      ) : filteredProducts.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F6F7FB] text-xs font-bold text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3.5">{t.market.colProduct}</th>
                  <th className="px-4 py-3.5">Uzum Market</th>
                  <th className="px-4 py-3.5">Wildberries</th>
                  <th className="px-4 py-3.5">Ozon</th>
                  <th className="px-4 py-3.5">Listee</th>
                  <th className="px-4 py-3.5">Olcha.uz</th>
                  <th className="px-4 py-3.5">Asaxiy</th>
                  <th className="px-4 py-3.5">{t.market.colStockRating}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProducts.map((p) => {
                  const getListing = (id) => p.listings?.find((l) => l.marketplaceId === id);
                  const prices = (p.listings || []).map((l) => l.price);
                  const minPrice = prices.length ? Math.min(...prices) : p.currentPrice;

                  return (
                    <tr key={p.id} className="hover:bg-slate-50/70 transition">
                      <td className="px-5 py-4 max-w-xs">
                        <Link
                          href={`/dashboard/products/${p.id}`}
                          className="font-bold text-[#101C45] hover:text-[#8538C8] inline-flex items-center gap-1"
                        >
                          <span className="line-clamp-1">{translateProductName(p.name, language)}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </Link>
                        <p className="text-xs text-slate-400 mt-0.5">{translateCategory(p.category, language)} • {p.brand}</p>
                      </td>
                      {['uzum', 'wildberries', 'ozon', 'listee', 'olcha', 'asaxiy'].map((mpId) => {
                        const l = getListing(mpId);
                        const isBest = l && l.price === minPrice;
                        return (
                          <td key={mpId} className="px-4 py-4 whitespace-nowrap">
                            {l ? (
                              <div>
                                <span className={`font-bold ${isBest ? 'text-emerald-600' : 'text-[#17213B]'}`}>
                                  {formatUZS(l.price)}
                                </span>
                                {isBest && (
                                  <span className="block text-[10px] font-semibold text-emerald-600">{t.market.bestPrice}</span>
                                )}
                              </div>
                            ) : (
                              <span className="text-slate-300">—</span>
                            )}
                          </td>
                        );
                      })}
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {p.inStock ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-500" />
                          )}
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                            {p.rating}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
