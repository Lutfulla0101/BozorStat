'use client';

export default function DataBadge({ type }) {
  if (type !== 'verified') return null;
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border bg-emerald-50 text-emerald-700 border-emerald-200">
      Verified
    </span>
  );
}
