'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Store,
  Search,
  TrendingUp,
  Users,
  Sparkles,
  Calculator,
  Heart,
  History,
  Settings,
  Shield,
  LogOut,
  X,
} from 'lucide-react';
import BozorStatLogo from '@/components/BozorStatLogo';
import { useLanguage } from '@/components/LanguageContext';
import { useAuth } from '@/components/AuthContext';

export default function Sidebar({ mobileOpen, onClose }) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { user, logout } = useAuth();

  const navItems = [
    { href: '/dashboard', label: t.sidebar.overview, icon: LayoutDashboard },
    { href: '/dashboard/market', label: t.sidebar.market, icon: Store },
    { href: '/dashboard/products', label: t.sidebar.products, icon: Search },
    { href: '/dashboard/trends', label: t.sidebar.trends, icon: TrendingUp },
    { href: '/dashboard/competitors', label: t.sidebar.competitors, icon: Users },
    { href: '/dashboard/ai-advisor', label: t.sidebar.aiAdvisor, icon: Sparkles },
    { href: '/dashboard/calculator', label: t.sidebar.calculator, icon: Calculator },
    { href: '/dashboard/favorites', label: t.sidebar.favorites, icon: Heart },
    { href: '/dashboard/history', label: t.sidebar.history, icon: History },
    { href: '/dashboard/settings', label: t.sidebar.settings, icon: Settings },
  ];

  const isActive = (href) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#101C45] text-slate-200 w-64 shrink-0">
      <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
        <Link href="/" onClick={onClose}>
          <BozorStatLogo variant="light" size="md" />
        </Link>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                active
                  ? 'bozor-gradient text-white shadow-md shadow-[#8538C8]/25'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}

        {user?.role === 'admin' && (
          <Link
            href="/dashboard/admin"
            onClick={onClose}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition mt-3 border border-purple-400/30 ${
              isActive('/dashboard/admin')
                ? 'bozor-gradient text-white'
                : 'text-purple-200 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Shield className="w-4 h-4 shrink-0" />
            <span>{t.sidebar.admin}</span>
          </Link>
        )}
      </nav>

      <div className="p-3 border-t border-white/10">
        <div className="rounded-xl bg-white/5 p-3 mb-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">{t.sidebar.plan}</span>
            <span className="px-2 py-0.5 rounded-md bg-[#8538C8] text-white font-bold text-[10px]">
              {user?.plan || 'FREE'}
            </span>
          </div>
          <p className="text-xs font-semibold text-white truncate mt-1">{user?.businessName || 'BozorStat Seller'}</p>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-rose-500/20 hover:text-rose-200 transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>{t.sidebar.logout}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block">{sidebarContent}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
          <div className="relative z-10">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
