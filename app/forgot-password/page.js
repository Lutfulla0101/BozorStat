'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import BozorStatLogo from '@/components/BozorStatLogo';
import { useLanguage } from '@/components/LanguageContext';
import { LANGUAGES } from '@/lib/i18n';
import { AUTH_COPY } from '@/lib/i18nLanding';

export default function ForgotPasswordPage() {
  const { language, setLanguage } = useLanguage();
  const c = AUTH_COPY[language] || AUTH_COPY.ru;
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || 'Error');
      else setMessage(data.message);
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200/80 p-8">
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
          <h1 className="text-2xl font-extrabold text-[#101C45]">{c.forgotTitle}</h1>
          <p className="text-sm text-slate-500 mt-1">{c.forgotSub}</p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 p-3 flex items-center gap-2 text-xs text-rose-700">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {message && (
          <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex items-start gap-2 text-xs text-emerald-700">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              required
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#8538C8]/30"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bozor-gradient text-white py-3 rounded-xl font-semibold text-sm cursor-pointer disabled:opacity-60"
          >
            {loading ? c.sending : c.sendInstruction}
          </button>
        </form>

        <Link
          href="/login"
          className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#101C45]"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> {c.backToLogin}
        </Link>
      </div>
    </div>
  );
}
