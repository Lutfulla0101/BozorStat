'use client';

import { useState, useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { Calculator, Save, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { calculateProfitMetrics, formatUZS } from '@/lib/scoring';
import { useLanguage } from '@/components/LanguageContext';

const MP_PRESETS = [
  { name: 'Uzum Market (15%)', commission: 15, delivery: 12000 },
  { name: 'Wildberries (18%)', commission: 18, delivery: 14000 },
  { name: 'Ozon (16%)', commission: 16, delivery: 15000 },
  { name: 'Listee (12%)', commission: 12, delivery: 15000 },
  { name: 'Olcha.uz (12%)', commission: 12, delivery: 18000 },
  { name: 'Asaxiy (11%)', commission: 11, delivery: 20000 },
  { name: 'Sello (10%)', commission: 10, delivery: 15000 },
  { name: 'ZoodMall (14%)', commission: 14, delivery: 16000 },
];

let nextId = 1;

function makeProduct(overrides = {}) {
  return {
    id: nextId++,
    name: '',
    quantity: 1,
    sellingPrice: 289000,
    purchasePrice: 145000,
    commissionPercent: 15,
    deliveryCost: 12000,
    packagingCost: 5000,
    otherExpenses: 8000,
    ...overrides,
  };
}

function initialProducts() {
  const price =
    typeof window !== 'undefined' ? Number(new URLSearchParams(window.location.search).get('price')) || 0 : 0;
  return [price ? makeProduct({ sellingPrice: price, purchasePrice: Math.round(price * 0.52) }) : makeProduct()];
}

export default function ProfitCalculatorPage() {
  const { t } = useLanguage();
  const [products, setProducts] = useState(initialProducts);
  const [activeId, setActiveId] = useState(() => products[0].id);
  const [savedToast, setSavedToast] = useState(false);

  const productLabel = (p, idx) => p.name.trim() || `${t.calculator.productDefault} ${idx + 1}`;

  const rows = useMemo(
    () =>
      products.map((p) => {
        const qty = Math.max(1, Math.floor(Number(p.quantity) || 1));
        const m = calculateProfitMetrics(p);
        return {
          product: p,
          qty,
          metrics: m,
          revenue: (Number(p.sellingPrice) || 0) * qty,
          totalExpenses: m.totalExpenses * qty,
          totalNetProfit: m.netProfit * qty,
        };
      }),
    [products]
  );

  const summary = useMemo(() => {
    const revenue = rows.reduce((s, r) => s + r.revenue, 0);
    const totalExpenses = rows.reduce((s, r) => s + r.totalExpenses, 0);
    const netProfit = rows.reduce((s, r) => s + r.totalNetProfit, 0);
    const units = rows.reduce((s, r) => s + r.qty, 0);
    const margin = revenue > 0 ? Number(((netProfit / revenue) * 100).toFixed(1)) : 0;
    return { revenue, totalExpenses, netProfit, units, margin };
  }, [rows]);

  const activeRow = rows.find((r) => r.product.id === activeId) || rows[0];

  const updateProduct = (id, key, value) =>
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, [key]: value } : p)));

  const addProduct = () => {
    const p = makeProduct();
    setProducts((prev) => [...prev, p]);
    setActiveId(p.id);
  };

  const removeProduct = (id) => {
    if (products.length === 1) return;
    const next = products.filter((item) => item.id !== id);
    setProducts(next);
    if (id === activeId) setActiveId(next[0].id);
  };

  const applyPreset = (preset) => {
    updateProduct(activeRow.product.id, 'commissionPercent', preset.commission);
    updateProduct(activeRow.product.id, 'deliveryCost', preset.delivery);
  };

  const compareData = rows.map((r, idx) => ({
    name: productLabel(r.product, idx),
    value: r.totalNetProfit,
    color: r.totalNetProfit > 0 ? '#10B981' : '#F43F5E',
  }));

  const saveToHistory = async () => {
    await fetch('/api/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: t.calculator.title,
        target: rows.map((r, idx) => `${productLabel(r.product, idx)} ×${r.qty}`).join(', '),
        module: 'Profit Calculator',
        details: `${t.calculator.totalNetProfit}: ${formatUZS(summary.netProfit)} (${summary.margin}%)`,
      }),
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const p = activeRow.product;
  const fields = [
    { key: 'name', label: t.calculator.productName, type: 'text' },
    { key: 'quantity', label: t.calculator.quantity, min: 1 },
    { key: 'sellingPrice', label: t.calculator.sellingPrice },
    { key: 'purchasePrice', label: t.calculator.purchasePrice },
    { key: 'commissionPercent', label: t.calculator.commission, max: 95 },
    { key: 'deliveryCost', label: t.calculator.delivery },
    { key: 'packagingCost', label: t.calculator.packaging },
    { key: 'otherExpenses', label: t.calculator.other },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#101C45]">{t.calculator.title}</h1>
          <p className="text-sm text-slate-500 mt-1">{t.calculator.subtitle}</p>
        </div>
        <button
          onClick={saveToHistory}
          className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-[#101C45] hover:bg-slate-50 inline-flex items-center gap-2 cursor-pointer"
        >
          {savedToast ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Save className="w-4 h-4 text-[#8538C8]" />}
          {savedToast ? t.calculator.savedBtn : t.calculator.saveBtn}
        </button>
      </div>

      {/* Summary across all products */}
      <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-sm">
        <h2 className="text-base font-bold text-[#101C45] mb-4">{t.calculator.summaryTitle}</h2>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { label: t.calculator.totalRevenue, value: formatUZS(summary.revenue) },
            { label: t.calculator.totalExpenses, value: formatUZS(summary.totalExpenses) },
            {
              label: t.calculator.totalNetProfit,
              value: formatUZS(summary.netProfit),
              cls: summary.netProfit > 0 ? 'text-emerald-700' : 'text-rose-700',
            },
            { label: t.calculator.avgMargin, value: `${summary.margin}%`, cls: 'text-[#8538C8]' },
            { label: t.calculator.totalUnits, value: summary.units },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-xs font-semibold text-slate-500">{s.label}</p>
              <p className={`text-xl font-extrabold mt-1 ${s.cls || 'text-[#101C45]'}`}>{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Product tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {rows.map((r, idx) => (
          <div
            key={r.product.id}
            className={`inline-flex items-center rounded-xl border text-xs font-semibold transition ${
              r.product.id === activeRow.product.id
                ? 'bg-[#8538C8] border-[#8538C8] text-white'
                : 'bg-white border-slate-200 text-[#101C45] hover:border-[#8538C8]'
            }`}
          >
            <button onClick={() => setActiveId(r.product.id)} className="pl-3.5 pr-2 py-1.5 cursor-pointer">
              {productLabel(r.product, idx)} ×{r.qty}
            </button>
            {rows.length > 1 && (
              <button
                onClick={() => removeProduct(r.product.id)}
                title={t.calculator.remove}
                aria-label={t.calculator.remove}
                className="pr-2.5 py-1.5 opacity-70 hover:opacity-100 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
        <button
          onClick={addProduct}
          className="px-3.5 py-1.5 rounded-xl border border-dashed border-[#8538C8] text-xs font-semibold text-[#8538C8] hover:bg-purple-50 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> {t.calculator.addProduct}
        </button>
      </div>

      {/* Presets (apply to selected product) */}
      <div className="flex flex-wrap gap-2">
        {MP_PRESETS.map((preset) => (
          <button
            key={preset.name}
            onClick={() => applyPreset(preset)}
            className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-[#8538C8] text-xs font-semibold text-[#101C45] transition cursor-pointer"
          >
            {preset.name}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-[#101C45] flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#8538C8]" /> {t.calculator.paramsTitle}
          </h2>

          {fields.map((field) => (
            <div key={field.key}>
              <label className="block text-xs font-semibold text-slate-600 mb-1">{field.label}</label>
              <input
                type={field.type || 'number'}
                min={field.type ? undefined : field.min ?? 0}
                max={field.max}
                value={p[field.key]}
                placeholder={field.key === 'name' ? productLabel(p, rows.indexOf(activeRow)) : undefined}
                onChange={(e) =>
                  updateProduct(p.id, field.key, field.type ? e.target.value : Number(e.target.value))
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#101C45] focus:outline-none focus:ring-2 focus:ring-[#8538C8]/30"
              />
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div
              className={`rounded-2xl p-5 border shadow-sm ${
                activeRow.metrics.isProfitable ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'
              }`}
            >
              <p className="text-xs font-semibold text-slate-600">{t.calculator.netProfit}</p>
              <p
                className={`text-2xl font-extrabold mt-1 ${
                  activeRow.metrics.isProfitable ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {formatUZS(activeRow.metrics.netProfit)}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                ×{activeRow.qty} = {formatUZS(activeRow.totalNetProfit)} · ROI: {activeRow.metrics.roi}%
              </p>
            </div>

            <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">{t.calculator.margin}</p>
              <p className="text-2xl font-extrabold text-[#8538C8] mt-1">{activeRow.metrics.profitMargin}%</p>
              <p className="text-xs text-slate-500 mt-1">
                {t.calculator.grossProfit}: {formatUZS(activeRow.metrics.grossProfit)}
              </p>
            </div>

            <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">{t.calculator.totalExpenses}</p>
              <p className="text-2xl font-extrabold text-[#101C45] mt-1">{formatUZS(activeRow.totalExpenses)}</p>
              <p className="text-xs text-slate-500 mt-1">
                {formatUZS(activeRow.metrics.totalExpenses)} {t.calculator.perUnit} · {t.calculator.commissionAmount}:{' '}
                {formatUZS(activeRow.metrics.commissionAmount)}
              </p>
            </div>

            <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">{t.calculator.breakEven}</p>
              <p className="text-2xl font-extrabold text-[#101C45] mt-1">{formatUZS(activeRow.metrics.breakEvenPrice)}</p>
              <p className="text-xs text-slate-500 mt-1">{t.calculator.breakEvenSub}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm">
            <h3 className="text-base font-bold text-[#101C45] mb-4">{t.calculator.compareTitle}</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={compareData}>
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                  <Tooltip formatter={(v) => formatUZS(v)} />
                  <Bar dataKey="value" name={t.calculator.totalNetProfit} radius={[8, 8, 0, 0]}>
                    {compareData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Per-product table */}
      <div className="rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-x-auto">
        <h3 className="text-base font-bold text-[#101C45] px-6 pt-5 pb-3">{t.calculator.productsTitle}</h3>
        <table className="w-full text-sm">
          <thead className="bg-[#F6F7FB] text-xs font-semibold text-slate-500 text-left">
            <tr>
              <th className="px-4 py-3">{t.calculator.productName}</th>
              <th className="px-4 py-3 text-right">{t.calculator.quantity}</th>
              <th className="px-4 py-3 text-right">{t.calculator.totalRevenue}</th>
              <th className="px-4 py-3 text-right">{t.calculator.totalExpenses}</th>
              <th className="px-4 py-3 text-right">{t.calculator.netProfit}</th>
              <th className="px-4 py-3 text-right">{t.calculator.totalNetProfit}</th>
              <th className="px-4 py-3 text-right">{t.calculator.margin}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr
                key={r.product.id}
                onClick={() => setActiveId(r.product.id)}
                className={`border-t border-slate-100 cursor-pointer hover:bg-slate-50 ${
                  r.product.id === activeRow.product.id ? 'bg-purple-50/50' : ''
                }`}
              >
                <td className="px-4 py-3 font-semibold text-[#101C45]">{productLabel(r.product, idx)}</td>
                <td className="px-4 py-3 text-right">{r.qty}</td>
                <td className="px-4 py-3 text-right">{formatUZS(r.revenue)}</td>
                <td className="px-4 py-3 text-right">{formatUZS(r.totalExpenses)}</td>
                <td className="px-4 py-3 text-right">{formatUZS(r.metrics.netProfit)}</td>
                <td
                  className={`px-4 py-3 text-right font-bold ${
                    r.totalNetProfit > 0 ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {formatUZS(r.totalNetProfit)}
                </td>
                <td className="px-4 py-3 text-right">{r.metrics.profitMargin}%</td>
              </tr>
            ))}
            <tr className="border-t-2 border-slate-200 font-bold text-[#101C45]">
              <td className="px-4 py-3">{t.calculator.total}</td>
              <td className="px-4 py-3 text-right">{summary.units}</td>
              <td className="px-4 py-3 text-right">{formatUZS(summary.revenue)}</td>
              <td className="px-4 py-3 text-right">{formatUZS(summary.totalExpenses)}</td>
              <td className="px-4 py-3 text-right">—</td>
              <td className={`px-4 py-3 text-right ${summary.netProfit > 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {formatUZS(summary.netProfit)}
              </td>
              <td className="px-4 py-3 text-right">{summary.margin}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
