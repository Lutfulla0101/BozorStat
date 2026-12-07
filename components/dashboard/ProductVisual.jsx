'use client';

import {
  Headphones,
  Smartphone,
  Home,
  Sparkles,
  Car,
  ShoppingBag,
  Blocks,
  Dumbbell,
  Cpu,
} from 'lucide-react';

const CATEGORY_MAP = {
  'Электроника': { icon: Headphones, bg: 'from-indigo-500/15 to-purple-500/15', color: 'text-[#8538C8]' },
  'Аксессуары для телефонов': { icon: Smartphone, bg: 'from-blue-500/15 to-indigo-500/15', color: 'text-blue-600' },
  'Товары для дома': { icon: Home, bg: 'from-emerald-500/15 to-teal-500/15', color: 'text-emerald-600' },
  'Бытовая техника': { icon: Cpu, bg: 'from-slate-500/15 to-indigo-500/15', color: 'text-[#101C45]' },
  'Красота и уход': { icon: Sparkles, bg: 'from-pink-500/15 to-purple-500/15', color: 'text-pink-600' },
  'Автотовары': { icon: Car, bg: 'from-amber-500/15 to-orange-500/15', color: 'text-amber-600' },
  'Одежда и аксессуары': { icon: ShoppingBag, bg: 'from-violet-500/15 to-fuchsia-500/15', color: 'text-violet-600' },
  'Детские товары': { icon: Blocks, bg: 'from-cyan-500/15 to-sky-500/15', color: 'text-cyan-600' },
  'Спорт и отдых': { icon: Dumbbell, bg: 'from-lime-500/15 to-emerald-500/15', color: 'text-emerald-600' },
};

export default function ProductVisual({ category = '', size = 'md' }) {
  const cfg = CATEGORY_MAP[category] || {
    icon: ShoppingBag,
    bg: 'from-slate-500/15 to-purple-500/15',
    color: 'text-[#8538C8]',
  };
  const Icon = cfg.icon;
  const dims = size === 'lg' ? 'w-20 h-20 rounded-2xl' : size === 'sm' ? 'w-11 h-11 rounded-xl' : 'w-full h-36 rounded-xl';
  const iconSize = size === 'lg' ? 'w-9 h-9' : size === 'sm' ? 'w-5 h-5' : 'w-11 h-11';

  return (
    <div className={`bg-gradient-to-br ${cfg.bg} flex items-center justify-center shrink-0 ${dims}`}>
      <Icon className={`${iconSize} ${cfg.color}`} />
    </div>
  );
}
