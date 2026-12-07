'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock, Building2, ArrowRight, AlertCircle } from 'lucide-react';
import BozorStatLogo from '@/components/BozorStatLogo';
import { useAuth } from '@/components/AuthContext';
import { useLanguage } from '@/components/LanguageContext';
import { LANGUAGES } from '@/lib/i18n';
import { AUTH_COPY } from '@/lib/i18nLanding';

export default function RegisterPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const { language, setLanguage } = useLanguage();
  const c = AUTH_COPY[language] || AUTH_COPY.ru;

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    businessName: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.fullName.trim().length < 2 || !form.email.includes('@') || form.password.length < 6 || form.businessName.trim().length < 2) {
      setError('Check all fields');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Error');
        setLoading(false);
        return;
      }
      await refreshUser();
      try {
        localStorage.setItem('bozorstat_show_plans', '1');
      } catch {}
      router.push('/dashboard?welcome=plans');
    } catch {
      setError('Network error');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-[#101C45]/10 border border-slate-200/80 p-8">
        <div className="flex justify-end mb-2">
          <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLanguage(l.code)}
                className={`px-2 py-0.5 text-[11px] font-semibold rounded-md cursor-pointer ${
                  language === l.code ? 'bg-white text-[#101C45] shadow-sm' : 'text-slate-500'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="text-center mb-6">
          <Link href="/" className="inline-block mb-4">
            <BozorStatLogo size="lg" />
          </Link>
          <h1 className="text-2xl font-extrabold text-[#101C45]">{c.registerTitle}</h1>
          <p className="text-sm text-slate-500 mt-1">{c.registerSub}</p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 p-3 flex items-center gap-2 text-xs text-rose-700 font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">{c.fullName}</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Azizbek Karimov"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#8538C8]/30 focus:border-[#8538C8]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">{c.businessName}</label>
            <div className="relative">
              <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                placeholder="Tashkent E-Com Store"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#8538C8]/30 focus:border-[#8538C8]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">{c.email}</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@company.uz"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#8538C8]/30 focus:border-[#8538C8]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">{c.password}</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder={c.passwordPlaceholder}
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#8538C8]/30 focus:border-[#8538C8]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bozor-gradient text-white py-3 rounded-xl font-semibold text-sm shadow-lg shadow-[#8538C8]/25 hover:opacity-95 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {loading ? c.registering : c.registerBtn}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 mt-6">
          {c.haveAccount}{' '}
          <Link href="/login" className="font-semibold text-[#8538C8] hover:underline">
            {c.loginLink}
          </Link>
        </p>
      </div>
    </div>
  );
}
