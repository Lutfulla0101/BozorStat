'use client';

import Link from 'next/link';
import { Star, TrendingUp, TrendingDown, Minus, Heart, ArrowUpRight } from 'lucide-react';
import ProductVisual from './ProductVisual';
import ScoreBadge from './ScoreBadge';
import DataBadge from './DataBadge';
import { formatUZS } from '@/lib/scoring';
import { useLanguage } from '@/components/LanguageContext';
import { translateCategory, translateProductName } from '@/lib/i18nLanding';

const MP_LABELS = {
  uzum: 'Uzum Market',
  olcha: 'Olcha.uz',
  asaxiy: 'Asaxiy',
  sello: 'Sello',
  zoodmall: 'ZoodMall',
  wildberries: 'Wildberries',
  ozon: 'Ozon',
  listee: 'Listee',
};

export default function ProductCard({ product, isFavorite = false, onToggleFavorite }) {
  const { t, language } = useLanguage();
  const TrendIcon =
    product.trendDirection === 'up' ? TrendingUp : product.trendDirection === 'down' ? TrendingDown : Minus;
  const trendColor =
    product.trendDirection === 'up'
      ? 'text-emerald-600 bg-emerald-50'
      : product.trendDirection === 'down'
      ? 'text-rose-600 bg-rose-50'
      : 'text-slate-600 bg-slate-100';

  const compColor =
    product.competitionLevel === 'low'
      ? 'text-emerald-700 bg-emerald-50'
      : product.competitionLevel === 'high'
      ? 'text-rose-700 bg-rose-50'
      : 'text-amber-700 bg-amber-50';

  return (
    <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-sm hover:shadow-md hover:border-[#8538C8]/40 transition flex flex-col justify-between">
      <div>
        <div className="relative mb-3">
          <ProductVisual category={product.category} />
          <div className="absolute top-2.5 left-2.5">
            <DataBadge type={product.dataType} />
          </div>
          {onToggleFavorite && (
            <button
              type="button"
              onClick={() => onToggleFavorite(product.id)}
              aria-label="Toggle favorite"
              className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer ${
                isFavorite
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'bg-white/90 text-slate-400 hover:text-rose-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 mb-1">
          <span className="font-semibold text-[#8538C8]">{MP_LABELS[product.primaryMarketplace] || product.primaryMarketplace}</span>
          <span className="truncate">{translateCategory(product.category, language)}</span>
        </div>

        <Link
          href={`/dashboard/products/${product.id}`}
          className="font-bold text-sm text-[#101C45] hover:text-[#8538C8] transition line-clamp-2 min-h-[40px] block"
        >
          {translateProductName(product.name, language)}
        </Link>

        <div className="flex items-center justify-between mt-3">
          <div>
            <p className="text-base font-extrabold text-[#101C45]">{formatUZS(product.currentPrice)}</p>
            <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="font-semibold text-slate-700">{product.rating}</span>
              <span>({product.reviewsCount})</span>
            </div>
          </div>
          <ScoreBadge score={product.opportunityScore} />
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold ${trendColor}`}>
            <TrendIcon className="w-3 h-3" />
            {product.trendPercent > 0 ? `+${product.trendPercent}%` : `${product.trendPercent}%`}
          </span>
          <span className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold ${compColor}`}>
            {t.common.compShort}: {product.competitionLevel === 'low' ? t.common.lowShort : product.competitionLevel === 'high' ? t.common.highShort : t.common.mediumShort}
          </span>
        </div>
        <Link
          href={`/dashboard/products/${product.id}`}
          className="text-xs font-semibold text-[#101C45] hover:text-[#8538C8] inline-flex items-center gap-0.5"
        >
          {t.common.details} <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
