'use client';

import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis } from 'recharts';
import { TrendingUp, Sparkles, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { LANDING_COPY } from '@/lib/i18nLanding';

const PREVIEW_DATA = [
  { name: 'Jul', uzum: 142, olcha: 78 },
  { name: 'Aug', uzum: 168, olcha: 84 },
  { name: 'Sep', uzum: 195, olcha: 96 },
  { name: 'Oct', uzum: 234, olcha: 110 },
  { name: 'Nov', uzum: 289, olcha: 132 },
  { name: 'Dec', uzum: 328, olcha: 148 },
];

export default function HeroDashboardPreview() {
  const { language } = useLanguage();
  const c = (LANDING_COPY[language] || LANDING_COPY.ru).preview;

  return (
    <div className="relative rounded-2xl bg-white/95 border border-slate-200/80 shadow-2xl shadow-[#101C45]/15 p-5 backdrop-blur-xl">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-xs font-semibold text-slate-500">{c.title}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="rounded-xl bg-[#F6F7FB] p-3 border border-slate-100">
          <p className="text-[11px] text-slate-500 font-medium">{c.tracked}</p>
          <p className="text-lg font-bold text-[#101C45] mt-0.5">4,150+</p>
          <span className="inline-flex items-center text-[11px] font-semibold text-emerald-600">
            <ArrowUpRight className="w-3 h-3" /> +18.4%
          </span>
        </div>
        <div className="rounded-xl bg-[#F6F7FB] p-3 border border-slate-100">
          <p className="text-[11px] text-slate-500 font-medium">{c.topScore}</p>
          <p className="text-lg font-bold text-[#8538C8] mt-0.5">86 / 100</p>
          <span className="text-[11px] text-slate-500">GaN 33W + USB-C</span>
        </div>
        <div className="rounded-xl bg-[#F6F7FB] p-3 border border-slate-100">
          <p className="text-[11px] text-slate-500 font-medium">{c.topGrowth}</p>
          <p className="text-lg font-bold text-[#101C45] mt-0.5">+34%</p>
          <span className="text-[11px] text-emerald-600 font-semibold">{c.niche}</span>
        </div>
      </div>

      <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-[#17213B] flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-[#8538C8]" />
            {c.demandIndex}
          </span>
          <span className="text-[11px] text-slate-400">{c.months}</span>
        </div>
        <div className="h-36 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={PREVIEW_DATA} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
              <defs>
                <linearGradient id="heroPurple" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8538C8" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#8538C8" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="heroNavy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#101C45" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#101C45" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #E2E8F0', fontSize: '12px' }} />
              <Area type="monotone" dataKey="uzum" stroke="#8538C8" strokeWidth={2.5} fill="url(#heroPurple)" />
              <Area type="monotone" dataKey="olcha" stroke="#101C45" strokeWidth={2} fill="url(#heroNavy)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-xl bg-gradient-to-r from-[#18245B] to-[#913BD0] p-3.5 text-white flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-xs font-semibold text-white/90">{c.aiTitle}</p>
          <p className="text-xs text-white/80 mt-0.5 leading-relaxed">{c.aiQuote}</p>
        </div>
      </div>
    </div>
  );
}
