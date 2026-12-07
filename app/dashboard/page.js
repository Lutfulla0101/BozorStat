'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  Package,
  TrendingUp,
  Users,
  Tag,
  Sparkles,
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import ProductCard from '@/components/dashboard/ProductCard';
import LoadingSkeleton from '@/components/dashboard/LoadingSkeleton';
import { formatUZS } from '@/lib/scoring';
import { useLanguage } from '@/components/LanguageContext';
import { translateCategory, translateMonth, translateProductName } from '@/lib/i18nLanding';

export default function DashboardOverviewPage() {
  const { t, language } = useLanguage();
  const [products, setProducts] = useState([]);
  const [trends, setTrends] = useState({ categories: [], salesSeries: [] });
  const [competitors, setCompetitors] = useState([]);
  const [history, setHistory] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/products').then((r) => r.json()),
      fetch('/api/trends').then((r) => r.json()),
      fetch('/api/competitors').then((r) => (r.ok ? r.json() : { competitors: [] })),
      fetch('/api/history').then((r) => (r.ok ? r.json() : { history: [] })),
      fetch('/api/favorites').then((r) => (r.ok ? r.json() : { favorites: [] })),
    ])
      .then(([prodRes, trendRes, compRes, histRes, favRes]) => {
        setProducts(prodRes.products || []);
        setTrends(trendRes || { categories: [], salesSeries: [] });
        setCompetitors(compRes.competitors || []);
        setHistory(histRes.history || []);
        setFavorites((favRes.favorites || []).map((f) => f.productId));
      })
      .finally(() => setLoading(false));
  }, []);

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

  if (loading) return <LoadingSkeleton rows={4} />;

  const avgPrice = products.length
    ? Math.round(products.reduce((acc, p) => acc + p.currentPrice, 0) / products.length)
    : 0;
  const topTrending = [...products].sort((a, b) => b.opportunityScore - a.opportunityScore).slice(0, 4);
  const priceDynamicsData = products[0]?.priceHistory || [];
  const localizedSalesSeries = (trends.salesSeries || []).map((s) => ({
    ...s,
    month: translateMonth(s.month, language),
  }));
  const localizedCategories = (trends.categories || []).slice(0, 5).map((c) => ({
    ...c,
    name: translateCategory(c.name, language),
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-[#101C45]">{t.overview.title}</h1>
          </div>
          <p className="text-sm text-slate-500 mt-1">{t.overview.subtitle}</p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/dashboard/ai-advisor"
            className="bozor-gradient text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-md shadow-[#8538C8]/20 inline-flex items-center gap-2 hover:opacity-95 transition"
          >
            <Sparkles className="w-4 h-4" />
            {t.overview.askAi}
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>{t.overview.trackedProducts}</span>
            <Package className="w-4 h-4 text-[#8538C8]" />
          </div>
          <p className="text-2xl font-extrabold text-[#101C45] mt-2">{products.length} SKU</p>
          <p className="text-xs text-emerald-600 font-semibold mt-1">{t.overview.activeMarketplaces}</p>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>{t.overview.avgPrice}</span>
            <Tag className="w-4 h-4 text-[#101C45]" />
          </div>
          <p className="text-2xl font-extrabold text-[#101C45] mt-2">{formatUZS(avgPrice)}</p>
          <p className="text-xs text-slate-500 mt-1">{t.overview.activeSample}</p>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>{t.overview.topCategory}</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-xl font-extrabold text-[#101C45] mt-2 truncate">
            {translateCategory(trends.categories?.[0]?.name || 'Аксессуары для телефонов', language)}
          </p>
          <p className="text-xs text-emerald-600 font-semibold mt-1">
            +{trends.categories?.[0]?.growth || 34}% ({t.overview.demandEstimate})
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>{t.overview.trackedCompetitors}</span>
            <Users className="w-4 h-4 text-[#8538C8]" />
          </div>
          <p className="text-2xl font-extrabold text-[#101C45] mt-2">{competitors.length}</p>
          <Link href="/dashboard/competitors" className="text-xs text-[#8538C8] font-semibold mt-1 inline-flex items-center gap-0.5 hover:underline">
            {t.overview.openTracker} <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-[#101C45]">{t.overview.demandChartTitle}</h2>
              <p className="text-xs text-slate-500">{t.overview.demandChartSub}</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={localizedSalesSeries}>
                <defs>
                  <linearGradient id="ovPurple" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8538C8" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#8538C8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="ovNavy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#101C45" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#101C45" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="uzum" name="Uzum Market" stroke="#8538C8" strokeWidth={2.5} fill="url(#ovPurple)" />
                <Area type="monotone" dataKey="wildberries" name="Wildberries" stroke="#CB11AB" strokeWidth={2} fill="none" />
                <Area type="monotone" dataKey="ozon" name="Ozon" stroke="#005BFF" strokeWidth={2} fill="none" />
                <Area type="monotone" dataKey="olcha" name="Olcha.uz" stroke="#101C45" strokeWidth={2} fill="url(#ovNavy)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-[#101C45]">{t.overview.catGrowthTitle}</h2>
              <p className="text-xs text-slate-500">{t.overview.catGrowthSub}</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={localizedCategories} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 11, fill: '#17213B' }} />
                <Tooltip />
                <Bar dataKey="growth" name="%" fill="#8538C8" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Price dynamics + Recent Insights / Activity */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-[#101C45]">{t.overview.priceDynTitle}</h2>
              <p className="text-xs text-slate-500">{translateProductName(products[0]?.name, language) || 'Uzum / Olcha / Asaxiy'}</p>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={priceDynamicsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip />
                <Line type="monotone" dataKey="uzum" name="Uzum" stroke="#8538C8" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="olcha" name="Olcha" stroke="#EB1537" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="asaxiy" name="Asaxiy" stroke="#008DFF" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-[#101C45] mb-3">{t.overview.recentActivity}</h2>
            <div className="space-y-3">
              {history.slice(0, 4).map((h) => (
                <div key={h.id} className="flex items-start gap-3 p-3 rounded-xl bg-[#F6F7FB] border border-slate-100">
                  <Clock className="w-4 h-4 text-[#8538C8] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#101C45] truncate">{h.action}: {h.target}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{h.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Link
            href="/dashboard/history"
            className="mt-4 text-xs font-semibold text-[#8538C8] hover:underline inline-flex items-center gap-1"
          >
            {t.overview.allHistory} <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Trending Products */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-[#101C45]">{t.overview.promisingProducts}</h2>
          <Link href="/dashboard/products" className="text-xs font-semibold text-[#8538C8] hover:underline">
            {t.overview.viewAll}
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topTrending.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              isFavorite={favorites.includes(p.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
