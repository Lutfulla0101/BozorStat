'use client';

import { useState, useEffect } from 'react';
import { Shield, Users, Database, RefreshCw, Activity, Layers, AlertCircle } from 'lucide-react';
import LoadingSkeleton from '@/components/dashboard/LoadingSkeleton';
import DataBadge from '@/components/dashboard/DataBadge';
import { useLanguage } from '@/components/LanguageContext';

export default function AdminPanelPage() {
  const { t, language } = useLanguage();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  const loadAdmin = () => {
    setLoading(true);
    fetch('/api/admin')
      .then(async (r) => {
        const json = await r.json();
        if (!r.ok) throw new Error(json.error || t.admin.restricted);
        return json;
      })
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAdmin();
  }, []);

  const updateUserPlan = async (userId, plan) => {
    await fetch('/api/admin', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update_user_plan', userId, plan }),
    });
    loadAdmin();
  };

  const syncDemoDataset = async () => {
    setSyncing(true);
    await fetch('/api/admin', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'sync_demo_dataset' }),
    });
    setSyncing(false);
    loadAdmin();
  };

  if (loading) return <LoadingSkeleton rows={4} />;

  if (error) {
    return (
      <div className="rounded-2xl bg-rose-50 border border-rose-200 p-6 flex items-center gap-3 text-rose-700">
        <AlertCircle className="w-5 h-5 shrink-0" />
        <div>
          <p className="font-bold text-sm">{t.admin.restricted}</p>
          <p className="text-xs mt-0.5">{error}</p>
        </div>
      </div>
    );
  }

  const locale = language === 'uz' ? 'uz-UZ' : language === 'en' ? 'en-US' : 'ru-RU';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#101C45] flex items-center gap-2">
            <Shield className="w-6 h-6 text-[#8538C8]" /> {t.admin.title}
          </h1>
          <p className="text-sm text-slate-500 mt-1">{t.admin.subtitle}</p>
        </div>
        <button
          onClick={syncDemoDataset}
          disabled={syncing}
          className="bozor-gradient text-white px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
          {t.admin.refreshDemo}
        </button>
      </div>

      {/* Platform Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: t.admin.usersCount, value: data.stats.totalUsers },
          { label: t.admin.productsCount, value: data.stats.totalProducts },
          { label: t.admin.competitorsCount, value: data.stats.totalCompetitors },
          { label: t.admin.aiCount, value: data.stats.totalAIConversations },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-sm">
            <p className="text-xs font-semibold text-slate-500">{s.label}</p>
            <p className="text-2xl font-extrabold text-[#101C45] mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Users & Subscriptions */}
      <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
          <Users className="w-4 h-4 text-[#8538C8]" />
          <h2 className="text-base font-bold text-[#101C45]">{t.admin.usersSubsTitle}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F6F7FB] text-xs font-bold text-slate-500 uppercase">
              <tr>
                <th className="px-6 py-3">{t.admin.colNameBiz}</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">{t.admin.colRole}</th>
                <th className="px-4 py-3">{t.admin.colPlan}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.users.map((u) => (
                <tr key={u.id}>
                  <td className="px-6 py-3.5">
                    <p className="font-bold text-[#101C45]">{u.fullName}</p>
                    <p className="text-xs text-slate-500">{u.businessName}</p>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{u.email}</td>
                  <td className="px-4 py-3.5 uppercase text-xs font-bold">{u.role}</td>
                  <td className="px-4 py-3.5">
                    <select
                      value={u.plan}
                      onChange={(e) => updateUserPlan(u.id, e.target.value)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold bg-white"
                    >
                      <option value="FREE">FREE</option>
                      <option value="PRO">PRO</option>
                      <option value="BUSINESS">BUSINESS</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Data Integrations & System Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-3">
          <h2 className="text-base font-bold text-[#101C45] flex items-center gap-2">
            <Database className="w-4 h-4 text-[#8538C8]" /> {t.admin.integrationsTitle}
          </h2>
          {data.integrations.map((mp) => (
            <div key={mp.slug} className="flex items-center justify-between p-3 rounded-xl bg-[#F6F7FB]">
              <div>
                <p className="text-sm font-bold text-[#101C45]">{mp.name}</p>
                <p className="text-xs text-slate-500">{mp.website} • {mp.trackedProductsCount} SKU</p>
              </div>
              <DataBadge type={mp.dataType} />
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-3">
          <h2 className="text-base font-bold text-[#101C45] flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#8538C8]" /> {t.admin.activityTitle}
          </h2>
          <div className="space-y-2.5 max-h-72 overflow-y-auto">
            {data.systemLogs.map((log) => (
              <div key={log.id} className="p-3 rounded-xl bg-[#F6F7FB] text-xs flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-[#101C45]">{log.event}</p>
                  <p className="text-slate-500">Actor: {log.actor}</p>
                </div>
                <span className="text-[11px] text-slate-400">
                  {new Date(log.createdAt).toLocaleTimeString(locale)}
                </span>
              </div>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
            <Layers className="w-4 h-4 text-[#8538C8]" />
            <span>{t.admin.categoriesCount}: {data.categories.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
