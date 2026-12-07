'use client';

import { useState, useEffect } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Plus, Trash2, CheckCircle2, XCircle, TrendingDown, TrendingUp } from 'lucide-react';
import LoadingSkeleton from '@/components/dashboard/LoadingSkeleton';
import EmptyState from '@/components/dashboard/EmptyState';
import { formatUZS } from '@/lib/scoring';
import { useLanguage } from '@/components/LanguageContext';
import { translateProductName } from '@/lib/i18nLanding';

export default function CompetitorsPage() {
  const { t, language } = useLanguage();
  const [competitors, setCompetitors] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    productName: '',
    sellerName: '',
    marketplace: 'uzum',
    currentPrice: '',
    targetPrice: '',
    notes: '',
  });
  const [error, setError] = useState('');

  const loadCompetitors = () => {
    fetch('/api/competitors')
      .then((r) => r.json())
      .then((d) => {
        const list = d.competitors || [];
        setCompetitors(list);
        if (list.length > 0 && !selected) setSelected(list[0]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCompetitors();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.productName.trim() || !form.sellerName.trim() || Number(form.currentPrice) <= 0) {
      setError('Error');
      return;
    }
    const res = await fetch('/api/competitors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Error');
      return;
    }
    setCompetitors((prev) => [data.competitor, ...prev]);
    setSelected(data.competitor);
    setForm({ productName: '', sellerName: '', marketplace: 'uzum', currentPrice: '', targetPrice: '', notes: '' });
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    await fetch(`/api/competitors?id=${id}`, { method: 'DELETE' });
    setCompetitors((prev) => prev.filter((c) => (c.id || c._id) !== id));
    if ((selected?.id || selected?._id) === id) setSelected(null);
  };

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-[#101C45]">{t.competitors.title}</h1>
          </div>
          <p className="text-sm text-slate-500 mt-1">{t.competitors.subtitle}</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bozor-gradient text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-md inline-flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> {t.competitors.addBtn}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="rounded-2xl bg-white p-6 border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-[#101C45]">{t.competitors.newTitle}</h2>
          {error && <p className="text-xs text-rose-600 font-semibold">{error}</p>}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder={t.competitors.productPlaceholder}
              value={form.productName}
              onChange={(e) => setForm({ ...form, productName: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              required
            />
            <input
              type="text"
              placeholder={t.competitors.sellerPlaceholder}
              value={form.sellerName}
              onChange={(e) => setForm({ ...form, sellerName: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              required
            />
            <select
              value={form.marketplace}
              onChange={(e) => setForm({ ...form, marketplace: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="uzum">Uzum Market</option>
              <option value="olcha">Olcha.uz</option>
              <option value="asaxiy">Asaxiy</option>
              <option value="sello">Sello</option>
              <option value="zoodmall">ZoodMall</option>
              <option value="wildberries">Wildberries</option>
              <option value="ozon">Ozon</option>
              <option value="listee">Listee</option>
            </select>
            <input
              type="number"
              placeholder={t.competitors.pricePlaceholder}
              value={form.currentPrice}
              onChange={(e) => setForm({ ...form, currentPrice: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              required
            />
            <input
              type="number"
              placeholder={t.competitors.targetPlaceholder}
              value={form.targetPrice}
              onChange={(e) => setForm({ ...form, targetPrice: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="text"
              placeholder={t.competitors.notesPlaceholder}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold cursor-pointer">
              {t.common.cancel}
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl bozor-gradient text-white text-sm font-semibold cursor-pointer">
              {t.common.save}
            </button>
          </div>
        </form>
      )}

      {competitors.length === 0 ? (
        <EmptyState title={t.competitors.emptyTitle} description={t.competitors.emptyDesc} />
      ) : (
        <>
          <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F6F7FB] text-xs font-bold text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3.5">{t.competitors.colProductNote}</th>
                    <th className="px-4 py-3.5">{t.competitors.colSeller}</th>
                    <th className="px-4 py-3.5">{t.competitors.colPlatform}</th>
                    <th className="px-4 py-3.5">{t.competitors.colPrice}</th>
                    <th className="px-4 py-3.5">{t.competitors.colChange}</th>
                    <th className="px-4 py-3.5">{t.competitors.colStock}</th>
                    <th className="px-4 py-3.5">{t.competitors.colActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {competitors.map((c) => {
                    const id = c.id || c._id;
                    const diff = c.currentPrice - c.previousPrice;
                    const isSelected = (selected?.id || selected?._id) === id;
                    return (
                      <tr
                        key={id}
                        onClick={() => setSelected(c)}
                        className={`cursor-pointer transition ${isSelected ? 'bg-purple-50/50' : 'hover:bg-slate-50'}`}
                      >
                        <td className="px-5 py-4 max-w-xs">
                          <p className="font-bold text-[#101C45]">{translateProductName(c.productName, language)}</p>
                          {c.notes && <p className="text-xs text-slate-500 mt-0.5">{c.notes}</p>}
                        </td>
                        <td className="px-4 py-4 font-semibold text-slate-700">{c.sellerName}</td>
                        <td className="px-4 py-4 uppercase text-xs font-bold text-[#8538C8]">{c.marketplace}</td>
                        <td className="px-4 py-4 font-bold text-[#101C45]">{formatUZS(c.currentPrice)}</td>
                        <td className="px-4 py-4">
                          {diff < 0 ? (
                            <span className="inline-flex items-center gap-1 text-emerald-600 text-xs font-bold">
                              <TrendingDown className="w-3.5 h-3.5" /> {formatUZS(diff)}
                            </span>
                          ) : diff > 0 ? (
                            <span className="inline-flex items-center gap-1 text-rose-600 text-xs font-bold">
                              <TrendingUp className="w-3.5 h-3.5" /> +{formatUZS(diff)}
                            </span>
                          ) : (
                            <span className="text-xs text-slate-400">{t.competitors.noChange}</span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          {c.inStock ? (
                            <span className="inline-flex items-center gap-1 text-emerald-600 text-xs font-semibold">
                              <CheckCircle2 className="w-4 h-4" /> {t.common.inStock}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-rose-600 text-xs font-semibold">
                              <XCircle className="w-4 h-4" /> {t.competitors.ended}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(id);
                            }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                            title={t.common.delete}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {selected && (
            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm">
              <h2 className="text-base font-bold text-[#101C45] mb-1">
                {t.competitors.historyTitle}: {translateProductName(selected.productName, language)} ({selected.sellerName})
              </h2>
              <p className="text-xs text-slate-500 mb-4">{t.competitors.historySub}</p>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={selected.priceHistory || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                    <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="price" name={t.common.price} stroke="#8538C8" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
