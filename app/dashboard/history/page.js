'use client';

import { useState, useEffect } from 'react';
import { History, Clock } from 'lucide-react';
import LoadingSkeleton from '@/components/dashboard/LoadingSkeleton';
import EmptyState from '@/components/dashboard/EmptyState';
import { useLanguage } from '@/components/LanguageContext';

export default function AnalyticsHistoryPage() {
  const { t, language } = useLanguage();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/history')
      .then((r) => r.json())
      .then((d) => setItems(d.history || []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSkeleton rows={4} />;

  const locale = language === 'uz' ? 'uz-UZ' : language === 'en' ? 'en-US' : 'ru-RU';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#101C45]">{t.history.title}</h1>
        <p className="text-sm text-slate-500 mt-1">{t.history.subtitle}</p>
      </div>

      {items.length === 0 ? (
        <EmptyState title={t.history.emptyTitle} description={t.history.emptyDesc} />
      ) : (
        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm divide-y divide-slate-100">
          {items.map((h) => (
            <div key={h.id} className="p-4 sm:p-5 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#8538C8] flex items-center justify-center shrink-0">
                  <History className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[#F6F7FB] text-[#101C45]">
                      {h.module}
                    </span>
                    <span className="text-sm font-bold text-[#101C45]">{h.action}: {h.target}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{h.details}</p>
                </div>
              </div>
              <span className="text-[11px] text-slate-400 whitespace-nowrap flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {new Date(h.createdAt).toLocaleDateString(locale)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
