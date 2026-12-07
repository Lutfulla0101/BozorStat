'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { TrendingUp, TrendingDown, Flame, Search } from 'lucide-react';
import LoadingSkeleton from '@/components/dashboard/LoadingSkeleton';
import { formatUZS } from '@/lib/scoring';
import { useLanguage } from '@/components/LanguageContext';
import { translateCategory, translateLevel, translateProductName } from '@/lib/i18nLanding';

export default function TrendFinderPage() {
  const { t, language } = useLanguage();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/trends')
      .then((r) => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-[#101C45]">{t.trends.title}</h1>
          </div>
          <p className="text-sm text-slate-500 mt-1">{t.trends.subtitle}</p>
        </div>
      </div>

      {/* Category Growth Chart */}
      <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-[#101C45] flex items-center gap-2">
            <Flame className="w-4 h-4 text-[#8538C8]" /> {t.trends.fastGrowing}
          </h2>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={(data?.categories || []).map((c) => ({ ...c, name: translateCategory(c.name, language) }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip />
              <Bar dataKey="growth" name={t.trends.growthLabel} fill="#8538C8" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Price Increasing vs Decreasing */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm">
          <h2 className="text-base font-bold text-[#101C45] mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" /> {t.trends.increasingTitle}
          </h2>
          <div className="space-y-3">
            {(data?.priceIncreasing || []).map((p) => (
              <Link
                key={p.id}
                href={`/dashboard/products/${p.id}`}
                className="flex items-center justify-between p-3 rounded-xl bg-[#F6F7FB] hover:bg-purple-50/60 transition"
              >
                <div className="min-w-0 pr-3">
                  <p className="text-sm font-bold text-[#101C45] truncate">{translateProductName(p.name, language)}</p>
                  <p className="text-xs text-slate-500">
                    {translateCategory(p.category, language)} • {t.trends.searchInterest}: {p.searchInterest}/100
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-[#101C45]">{formatUZS(p.currentPrice)}</p>
                  <span className="text-xs font-bold text-emerald-600">+{p.trendPercent}%</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm">
          <h2 className="text-base font-bold text-[#101C45] mb-4 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-rose-600" /> {t.trends.decreasingTitle}
          </h2>
          <div className="space-y-3">
            {(data?.priceDecreasing || []).map((p) => (
              <Link
                key={p.id}
                href={`/dashboard/products/${p.id}`}
                className="flex items-center justify-between p-3 rounded-xl bg-[#F6F7FB] hover:bg-rose-50/40 transition"
              >
                <div className="min-w-0 pr-3">
                  <p className="text-sm font-bold text-[#101C45] truncate">{translateProductName(p.name, language)}</p>
                  <p className="text-xs text-slate-500">
                    {translateCategory(p.category, language)} • {t.common.competition}: {translateLevel(p.competitionLevel, language)}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-[#101C45]">{formatUZS(p.currentPrice)}</p>
                  <span className="text-xs font-bold text-rose-600">{p.trendPercent}%</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Category Table */}
      <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-[#101C45] flex items-center gap-2">
            <Search className="w-4 h-4 text-[#8538C8]" /> {t.trends.summaryTitle}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F6F7FB] text-xs font-bold text-slate-500 uppercase">
              <tr>
                <th className="px-6 py-3">{t.trends.colCategory}</th>
                <th className="px-4 py-3">{t.trends.colGrowth}</th>
                <th className="px-4 py-3">{t.trends.colAvgPrice}</th>
                <th className="px-4 py-3">{t.trends.colCompetition}</th>
                <th className="px-4 py-3">{t.trends.colDemand}</th>
                <th className="px-4 py-3">SKU</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(data?.categories || []).map((c) => (
                <tr key={c.name}>
                  <td className="px-6 py-3.5 font-bold text-[#101C45]">{translateCategory(c.name, language)}</td>
                  <td className="px-4 py-3.5 font-bold text-emerald-600">+{c.growth}%</td>
                  <td className="px-4 py-3.5">{formatUZS(c.avgPrice)}</td>
                  <td className="px-4 py-3.5">{translateLevel(c.competition, language)}</td>
                  <td className="px-4 py-3.5">{translateLevel(c.demand, language)}</td>
                  <td className="px-4 py-3.5">{c.productsCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
