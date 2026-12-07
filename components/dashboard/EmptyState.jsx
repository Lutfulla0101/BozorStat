'use client';

import { Inbox } from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';

export default function EmptyState({ title, description, action = null }) {
  const { t } = useLanguage();
  return (
    <div className="rounded-2xl bg-white border border-slate-200/80 p-10 text-center flex flex-col items-center justify-center">
      <div className="w-12 h-12 rounded-2xl bg-[#F6F7FB] flex items-center justify-center text-slate-400 mb-3">
        <Inbox className="w-6 h-6" />
      </div>
      <h3 className="text-base font-bold text-[#101C45]">{title || t.common.noData}</h3>
      <p className="text-sm text-slate-500 mt-1 max-w-md">{description || t.common.noDataDesc}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
