'use client';

import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, Info } from 'lucide-react';
import ProductCard from '@/components/dashboard/ProductCard';
import LoadingSkeleton from '@/components/dashboard/LoadingSkeleton';
import EmptyState from '@/components/dashboard/EmptyState';
import { useLanguage } from '@/components/LanguageContext';
import { translateCategory } from '@/lib/i18nLanding';

export default function ProductHunterPage() {
  const { t, language } = useLanguage();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [marketplace, setMarketplace] = useState('all');
  const [sort, setSort] = useState('score_desc');
  const [trend, setTrend] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({ search, category, marketplace, sort, trend });
    Promise.all([
      fetch(`/api/products?${params.toString()}`).then((r) => r.json()),
      fetch('/api/favorites').then((r) => (r.ok ? r.json() : { favorites: [] })),
    ])
      .then(([prodRes, favRes]) => {
        if (!active) return;
        setProducts(prodRes.products || []);
        setCategories(prodRes.categories || []);
        setFavorites((favRes.favorites || []).map((f) => f.productId));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [search, category, marketplace, sort, trend]);

  const toggleFavorite = async (productId) => {
    const res = await fetch('/api/favorites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId }),
    });
    if (res.ok) {
      const data = await res.json();
      setFavorites((prev) =>
        data.favorited ? [...prev, productId] : prev.filter((id) => id !== productId)
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-[#101C45]">{t.products.title}</h1>
          </div>
          <p className="text-sm text-slate-500 mt-1">{t.products.subtitle}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative lg:col-span-2">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.products.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#8538C8]/30"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
        >
          <option value="all">{t.common.allCategories}</option>
          {categories.map((c) => (
            <option key={c} value={c}>{translateCategory(c, language)}</option>
          ))}
        </select>

        <select
          value={marketplace}
          onChange={(e) => setMarketplace(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
        >
          <option value="all">{t.common.allMarketplaces}</option>
          <option value="uzum">Uzum Market</option>
          <option value="olcha">Olcha.uz</option>
          <option value="asaxiy">Asaxiy</option>
          <option value="sello">Sello</option>
          <option value="zoodmall">ZoodMall</option>
          <option value="wildberries">Wildberries</option>
          <option value="ozon">Ozon</option>
          <option value="listee">Listee</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white font-medium"
        >
          <option value="score_desc">{t.products.sortScore}</option>
          <option value="trend_desc">{t.products.sortTrend}</option>
          <option value="popularity">{t.products.sortPopularity}</option>
          <option value="price_asc">{t.products.sortPriceAsc}</option>
          <option value="price_desc">{t.products.sortPriceDesc}</option>
        </select>
      </div>

      {/* Quick Trend Filter & Disclaimer */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-slate-400" />
          {[
            { id: 'all', label: t.products.filterAll },
            { id: 'up', label: t.products.filterUp },
            { id: 'stable', label: t.products.filterStable },
            { id: 'down', label: t.products.filterDown },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTrend(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                trend === item.id ? 'bg-[#101C45] text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-500 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-[#8538C8]" />
          {t.common.scoreDisclaimer}
        </p>
      </div>

      {loading ? (
        <LoadingSkeleton rows={4} />
      ) : products.length === 0 ? (
        <EmptyState
          title={t.products.notFoundTitle}
          description={t.products.notFoundDesc}
          action={
            <button
              onClick={() => {
                setSearch('');
                setCategory('all');
                setMarketplace('all');
                setTrend('all');
              }}
              className="px-4 py-2 rounded-xl bozor-gradient text-white text-xs font-semibold cursor-pointer"
            >
              {t.products.resetFilters}
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              isFavorite={favorites.includes(p.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
