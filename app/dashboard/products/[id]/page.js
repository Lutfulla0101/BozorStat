'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { ArrowLeft, Star, Calculator, Info, CheckCircle2, XCircle } from 'lucide-react';
import ProductVisual from '@/components/dashboard/ProductVisual';
import ScoreBadge from '@/components/dashboard/ScoreBadge';
import DataBadge from '@/components/dashboard/DataBadge';
import LoadingSkeleton from '@/components/dashboard/LoadingSkeleton';
import { formatUZS } from '@/lib/scoring';
import { useLanguage } from '@/components/LanguageContext';
import { translateCategory, translateLevel, translateProductName } from '@/lib/i18nLanding';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { t, language } = useLanguage();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setProduct(data?.product || null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSkeleton rows={3} />;
  if (!product) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center">
        <p className="font-bold text-[#101C45]">{t.products.notFoundTitle}</p>
        <Link href="/dashboard/products" className="text-sm text-[#8538C8] mt-2 inline-block hover:underline">
          ← {t.products.backToHunter}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/products"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#101C45]"
      >
        <ArrowLeft className="w-4 h-4" /> {t.products.backToHunter}
      </Link>

      {/* Top Product Summary */}
      <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm grid lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 flex flex-col sm:flex-row gap-5 items-start">
          <ProductVisual category={product.category} size="lg" />
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <DataBadge type={product.dataType} />
              <span className="text-xs font-semibold text-slate-500">SKU: {product.sku}</span>
              <span className="text-xs font-semibold text-[#8538C8]">{translateCategory(product.category, language)}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#101C45]">{translateProductName(product.name, language)}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <span className="font-extrabold text-xl text-[#101C45]">{formatUZS(product.currentPrice)}</span>
              <span className="inline-flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <b>{product.rating}</b> ({product.reviewsCount} {t.products.reviews})
              </span>
              <span>{t.products.estOrders}: {product.estimatedMonthlyOrders}</span>
            </div>
          </div>
        </div>

        {/* Market Score Box */}
        <div className="lg:col-span-5 rounded-2xl bg-[#F6F7FB] p-5 border border-slate-200/70 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{t.common.score}</span>
            <ScoreBadge score={product.opportunityScore} size="lg" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="bg-white rounded-xl p-2.5 border border-slate-100">
              <span className="text-slate-400 block">{t.common.demand}</span>
              <span className="font-bold text-[#101C45]">{translateLevel(product.demandLevel, language)}</span>
            </div>
            <div className="bg-white rounded-xl p-2.5 border border-slate-100">
              <span className="text-slate-400 block">{t.common.competition}</span>
              <span className="font-bold text-[#101C45]">{translateLevel(product.competitionLevel, language)}</span>
            </div>
            <div className="bg-white rounded-xl p-2.5 border border-slate-100">
              <span className="text-slate-400 block">{t.common.trend}</span>
              <span className="font-bold text-emerald-600">
                {product.trendPercent > 0 ? `+${product.trendPercent}%` : `${product.trendPercent}%`}
              </span>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 flex items-start gap-1.5">
            <Info className="w-3.5 h-3.5 text-[#8538C8] shrink-0 mt-0.5" />
            <span>{t.common.scoreDisclaimer}</span>
          </p>
          <Link
            href={`/dashboard/calculator?price=${product.currentPrice}`}
            className="w-full bozor-gradient text-white py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-95 transition"
          >
            <Calculator className="w-4 h-4" />
            {t.products.calcProfitBtn}
          </Link>
        </div>
      </div>

      {/* Price History Chart */}
      <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm">
        <h2 className="text-base font-bold text-[#101C45] mb-1">{t.products.priceHistoryTitle}</h2>
        <p className="text-xs text-slate-500 mb-4">{t.products.priceHistorySub}</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={product.priceHistory || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="uzum" name="Uzum Market" stroke="#8538C8" strokeWidth={2.5} />
              <Line type="monotone" dataKey="olcha" name="Olcha.uz" stroke="#EB1537" strokeWidth={2} />
              <Line type="monotone" dataKey="asaxiy" name="Asaxiy" stroke="#008DFF" strokeWidth={2} />
              <Line type="monotone" dataKey="sello" name="Sello" stroke="#00C48C" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Marketplace Listings Table */}
      <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="text-base font-bold text-[#101C45]">{t.products.listingsTitle}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F6F7FB] text-xs font-bold text-slate-500 uppercase">
              <tr>
                <th className="px-6 py-3">{t.products.colMarketplace}</th>
                <th className="px-4 py-3">{t.products.colSeller}</th>
                <th className="px-4 py-3">{t.products.colPrice}</th>
                <th className="px-4 py-3">{t.products.colRating}</th>
                <th className="px-4 py-3">{t.products.colStock}</th>
                <th className="px-4 py-3">{t.products.colSource}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(product.listings || []).map((l) => (
                <tr key={l.marketplaceId}>
                  <td className="px-6 py-3.5 font-bold text-[#101C45]">{l.marketplaceName}</td>
                  <td className="px-4 py-3.5 text-slate-600">{l.sellerName}</td>
                  <td className="px-4 py-3.5 font-bold text-[#101C45]">{formatUZS(l.price)}</td>
                  <td className="px-4 py-3.5">{l.rating} ({l.reviewsCount})</td>
                  <td className="px-4 py-3.5">
                    {l.inStock ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 text-xs font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {t.common.inStock} ({l.stockEstimate})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rose-600 text-xs font-semibold">
                        <XCircle className="w-3.5 h-3.5" /> {t.common.outOfStock}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <DataBadge type={l.dataType} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
