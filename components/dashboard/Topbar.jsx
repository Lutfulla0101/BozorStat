'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bell, Menu, CheckCheck } from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { useAuth } from '@/components/AuthContext';
import { LANGUAGES } from '@/lib/i18n';

export default function Topbar({ onOpenMobile }) {
  const { language, setLanguage, t } = useLanguage();
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [openNotif, setOpenNotif] = useState(false);

  useEffect(() => {
    fetch('/api/notifications')
      .then((r) => (r.ok ? r.json() : { notifications: [] }))
      .then((d) => setNotifications(d.notifications || []))
      .catch(() => {});
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = async () => {
    await fetch('/api/notifications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ markAllRead: true }),
    });
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobile}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        {/* Language selector */}
        <div className="flex items-center bg-[#F6F7FB] rounded-lg p-0.5 border border-slate-200/70">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => setLanguage(l.code)}
              className={`px-2 py-1 text-xs font-semibold rounded-md transition cursor-pointer ${
                language === l.code ? 'bg-white text-[#101C45] shadow-sm' : 'text-slate-500 hover:text-[#101C45]'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setOpenNotif(!openNotif)}
            className="relative p-2 rounded-xl bg-[#F6F7FB] hover:bg-slate-200/60 text-slate-600 transition cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8538C8] text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {openNotif && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-[#101C45]">{t.topbar.notifications}</span>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-[11px] font-semibold text-[#8538C8] flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5" /> {t.topbar.markAllRead}
                  </button>
                )}
              </div>
              <div className="max-h-64 overflow-y-auto space-y-2">
                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">{t.topbar.noNotifications}</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-2.5 rounded-xl text-xs border ${
                        n.read ? 'bg-slate-50 border-slate-100 text-slate-500' : 'bg-purple-50/50 border-purple-100 text-[#17213B]'
                      }`}
                    >
                      <p className="font-bold">{n.title}</p>
                      <p className="mt-0.5 leading-relaxed">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User profile */}
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl hover:bg-slate-100 transition"
        >
          <div className="w-8 h-8 rounded-xl bozor-gradient text-white font-bold text-xs flex items-center justify-center">
            {(user?.fullName || 'BS').slice(0, 2).toUpperCase()}
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-bold text-[#101C45] leading-tight">{user?.fullName || t.topbar.userFallback}</p>
            <p className="text-[11px] text-slate-500 leading-tight">{user?.email || ''}</p>
          </div>
        </Link>
      </div>
    </header>
  );
}
