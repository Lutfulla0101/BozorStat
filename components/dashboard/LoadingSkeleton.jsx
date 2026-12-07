'use client';

export default function LoadingSkeleton({ rows = 3 }) {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 rounded-2xl bg-white border border-slate-200/70 p-5">
            <div className="h-3 w-24 bg-slate-200 rounded mb-3" />
            <div className="h-7 w-32 bg-slate-200 rounded" />
          </div>
        ))}
      </div>
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-20 rounded-2xl bg-white border border-slate-200/70" />
        ))}
      </div>
    </div>
  );
}
