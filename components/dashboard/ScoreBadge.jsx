'use client';

export default function ScoreBadge({ score = 50, size = 'sm' }) {
  const color =
    score >= 75
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : score >= 50
      ? 'bg-purple-50 text-[#8538C8] border-purple-200'
      : 'bg-slate-100 text-slate-600 border-slate-200';

  return (
    <span
      title="Opportunity Score (аналитическая оценка 0–100)"
      className={`inline-flex items-center gap-1 rounded-xl border font-bold ${color} ${
        size === 'lg' ? 'px-3.5 py-1.5 text-sm' : 'px-2.5 py-1 text-xs'
      }`}
    >
      <span>{score}</span>
      <span className="font-medium opacity-70">/100</span>
    </span>
  );
}
