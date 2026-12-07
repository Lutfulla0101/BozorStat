'use client';

import { useState, useEffect } from 'react';
import { User, CreditCard, ShieldCheck, CheckCircle2, Check } from 'lucide-react';
import { useAuth } from '@/components/AuthContext';
import { useLanguage } from '@/components/LanguageContext';
import { LANGUAGES } from '@/lib/i18n';
import { formatUZS } from '@/lib/scoring';

export default function SettingsPage() {
  const { user, refreshUser } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [businessName, setBusinessName] = useState(user?.businessName || '');
  const [plans, setPlans] = useState([]);
  const [currentSub, setCurrentSub] = useState(null);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || '');
      setBusinessName(user.businessName || '');
    }
    fetch('/api/subscriptions')
      .then((r) => r.json())
      .then((d) => {
        setPlans(d.plans || []);
        setCurrentSub(d.current || null);
      });
  }, [user]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavedMsg('');
    const res = await fetch('/api/auth/me', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, businessName, language }),
    });
    if (res.ok) {
      await refreshUser();
      setSavedMsg(t.settings.savedOk);
    }
  };

  const handleSelectPlan = async (planId) => {
    const res = await fetch('/api/subscriptions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan: planId }),
    });
    const data = await res.json();
    if (res.ok) {
      setCurrentSub(data.subscription);
      await refreshUser();
      setSavedMsg(data.message);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#101C45]">{t.settings.title}</h1>
        <p className="text-sm text-slate-500 mt-1">{t.settings.subtitle}</p>
      </div>

      {savedMsg && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-center gap-2 text-xs font-semibold text-emerald-700">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{savedMsg}</span>
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Profile Form */}
        <form onSubmit={handleSaveProfile} className="lg:col-span-7 rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-[#101C45] flex items-center gap-2">
            <User className="w-4 h-4 text-[#8538C8]" /> {t.settings.profileTitle}
          </h2>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">{t.settings.fullName}</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">{t.settings.email}</label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">{t.settings.businessName}</label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">{t.settings.interfaceLang}</label>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((l) => (
                <button
                  type="button"
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                    language === l.code ? 'bozor-gradient text-white border-transparent' : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  {l.name}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="bozor-gradient text-white px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer">
            {t.settings.saveChanges}
          </button>
        </form>

        {/* Account Status & Limits */}
        <div className="lg:col-span-5 rounded-2xl bg-[#101C45] text-white p-6 shadow-sm flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#C084FC]" />
            </div>
            <h2 className="text-lg font-bold">{t.settings.accountStatusTitle}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{t.settings.accountStatusDesc}</p>
          </div>

          <div className="space-y-3 pt-2">
            <div className="rounded-xl bg-white/10 p-3.5 flex items-center justify-between text-xs">
              <span className="text-slate-300">{t.settings.roleLabel}</span>
              <span className="font-bold uppercase text-purple-200">{user?.role || 'user'}</span>
            </div>
            <div className="rounded-xl bg-white/10 p-3.5 flex items-center justify-between text-xs">
              <span className="text-slate-300">{t.settings.aiQuotaLabel}</span>
              <span className="font-bold text-white">
                {currentSub?.aiCreditsUsed || 0} / {currentSub?.aiCreditsLimit || 10}
              </span>
            </div>
            <div className="rounded-xl bg-white/10 p-3.5 flex items-center justify-between text-xs">
              <span className="text-slate-300">{t.settings.compQuotaLabel}</span>
              <span className="font-bold text-white">{currentSub?.competitorLimit || 3}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Plans */}
      <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#101C45] flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-[#8538C8]" /> {t.settings.subTitle}
          </h2>
          <span className="text-xs text-slate-500">
            {t.settings.currentPlanLabel}: <b className="text-[#8538C8]">{currentSub?.plan || user?.plan || 'FREE'}</b> ({t.settings.noPaymentsNotice})
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {plans.map((p) => {
            const isCurrent = (currentSub?.plan || user?.plan) === p.id;
            return (
              <div
                key={p.id}
                className={`rounded-2xl p-5 border flex flex-col justify-between ${
                  isCurrent ? 'border-[#8538C8] bg-purple-50/30' : 'border-slate-200 bg-[#F6F7FB]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-[#101C45]">{p.name}</span>
                    {isCurrent && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#8538C8] text-white">
                        {t.settings.activeBadge}
                      </span>
                    )}
                  </div>
                  <p className="text-xl font-extrabold text-[#101C45] mt-2">
                    {p.priceUzs === 0 ? t.settings.freeLabel : `${formatUZS(p.priceUzs)} ${t.settings.perMonth}`}
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-slate-600">
                    {(p.features?.[language] || p.features?.ru || []).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#8538C8] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  disabled={isCurrent}
                  onClick={() => handleSelectPlan(p.id)}
                  className={`mt-5 w-full py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    isCurrent
                      ? 'bg-slate-200 text-slate-500 cursor-default'
                      : 'bozor-gradient text-white hover:opacity-95'
                  }`}
                >
                  {isCurrent ? t.settings.currentPlanBtn : `${t.settings.switchTo} ${p.id}`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
