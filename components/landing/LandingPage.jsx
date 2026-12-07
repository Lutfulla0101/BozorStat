'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Search,
  TrendingUp,
  Users,
  Sparkles,
  Calculator,
  Gauge,
  Check,
  ChevronDown,
  ArrowRight,
  BarChart3,
  Globe,
  Send,
  Menu,
  X,
} from 'lucide-react';
import BozorStatLogo from '@/components/BozorStatLogo';
import HeroDashboardPreview from './HeroDashboardPreview';
import { useLanguage } from '@/components/LanguageContext';
import { useAuth } from '@/components/AuthContext';
import { LANGUAGES } from '@/lib/i18n';
import { LANDING_COPY } from '@/lib/i18nLanding';

const MARKETPLACES = [
  { name: 'Uzum Market', badge: '№1 UZ', color: 'bg-[#7000FF]/10 text-[#7000FF]' },
  { name: 'Wildberries', badge: 'CIS Giant', color: 'bg-fuchsia-50 text-[#CB11AB]' },
  { name: 'Ozon', badge: 'Global & UZ', color: 'bg-blue-50 text-[#005BFF]' },
  { name: 'Listee', badge: 'UZ Marketplace', color: 'bg-emerald-50 text-emerald-600' },
  { name: 'Olcha.uz', badge: 'Tech & Home', color: 'bg-rose-50 text-rose-600' },
  { name: 'Asaxiy', badge: 'Electronics & Books', color: 'bg-sky-50 text-sky-600' },
  { name: 'Sello', badge: 'Fast Growing', color: 'bg-teal-50 text-teal-600' },
  { name: 'ZoodMall', badge: 'Cross-border', color: 'bg-amber-50 text-amber-600' },
];

const FEATURE_ICONS = [BarChart3, Search, TrendingUp, Users, Sparkles, Calculator];

export default function LandingPage() {
  const { language, setLanguage, t } = useLanguage();
  const { user } = useAuth();
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);

  const lCopy = LANDING_COPY[language] || LANDING_COPY.ru;

  return (
    <div id="top" className="min-h-screen bg-[#F6F7FB] text-[#17213B]">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <BozorStatLogo size="md" />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#top" className="hover:text-[#8538C8] transition-colors">{t.nav.home}</a>
            <a href="#features" className="hover:text-[#8538C8] transition-colors">{t.nav.features}</a>
            <a href="#analytics" className="hover:text-[#8538C8] transition-colors">{t.nav.analytics}</a>
            <a href="#pricing" className="hover:text-[#8538C8] transition-colors">{t.nav.pricing}</a>
            <a href="#about" className="hover:text-[#8538C8] transition-colors">{t.nav.about}</a>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                    language === l.code
                      ? 'bg-white text-[#101C45] shadow-sm'
                      : 'text-slate-500 hover:text-[#101C45]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {user ? (
              <Link
                href="/dashboard"
                className="bozor-gradient text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md shadow-[#8538C8]/25 hover:opacity-95 transition"
              >
                {t.nav.dashboard}
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-[#101C45] hover:bg-slate-100 transition"
                >
                  {t.nav.login}
                </Link>
                <Link
                  href="/register"
                  className="bozor-gradient text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-md shadow-[#8538C8]/25 hover:opacity-95 transition"
                >
                  {t.nav.startFree}
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-3">
            <div className="flex flex-col gap-2 text-sm font-medium">
              <a href="#top" onClick={() => setMobileMenu(false)} className="py-1.5">{t.nav.home}</a>
              <a href="#features" onClick={() => setMobileMenu(false)} className="py-1.5">{t.nav.features}</a>
              <a href="#analytics" onClick={() => setMobileMenu(false)} className="py-1.5">{t.nav.analytics}</a>
              <a href="#pricing" onClick={() => setMobileMenu(false)} className="py-1.5">{t.nav.pricing}</a>
              <a href="#about" onClick={() => setMobileMenu(false)} className="py-1.5">{t.nav.about}</a>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md ${
                    language === l.code ? 'bg-[#101C45] text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <div className="flex gap-2 pt-2">
              <Link href="/login" className="flex-1 text-center py-2.5 rounded-xl border border-slate-200 text-sm font-semibold">
                {t.nav.login}
              </Link>
              <Link href="/register" className="flex-1 text-center py-2.5 rounded-xl bozor-gradient text-white text-sm font-semibold">
                {t.nav.startFree}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#8538C8]/10 blur-3xl pointer-events-none" />
        <div className="absolute top-32 -left-24 w-80 h-80 rounded-full bg-[#101C45]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#8538C8]" />
              <span className="text-xs font-semibold text-[#101C45]">{t.hero.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#101C45] leading-[1.12]">
              {t.hero.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={user ? '/dashboard' : '/register'}
                className="bozor-gradient text-white px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-lg shadow-[#8538C8]/25 hover:opacity-95 transition inline-flex items-center gap-2"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#features"
                className="bg-white text-[#101C45] border border-slate-200 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base hover:bg-slate-50 transition"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-[#101C45]" />
                UZ • RU • EN
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <HeroDashboardPreview />
          </motion.div>
        </div>
      </section>

      {/* Supported Marketplaces */}
      <section className="py-10 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-400 mb-6">
            {lCopy.mpTitle}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {MARKETPLACES.map((mp) => (
              <div
                key={mp.name}
                className="rounded-2xl border border-slate-100 bg-[#F6F7FB] p-4 flex flex-col items-center text-center hover:border-[#8538C8]/40 transition"
              >
                <span className="font-bold text-[#101C45] text-base">{mp.name}</span>
                <span className={`mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${mp.color}`}>
                  {mp.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8538C8]">{lCopy.featuresTag}</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101C45] mt-2">
            {lCopy.featuresTitle}
          </h2>
          <p className="text-slate-600 mt-3">{lCopy.featuresSub}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lCopy.features.map((f, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="rounded-2xl bg-white p-6 border border-slate-200/70 shadow-sm hover:shadow-md hover:border-[#8538C8]/30 transition"
              >
                <div className="w-11 h-11 rounded-xl bozor-gradient flex items-center justify-center text-white mb-4 shadow-md shadow-[#8538C8]/20">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#101C45]">{f.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* How it works + Analytics */}
      <section id="analytics" className="py-20 bg-[#101C45] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C084FC]">{lCopy.howTag}</span>
              <h2 className="text-3xl font-extrabold leading-tight">{lCopy.howTitle}</h2>
              <div className="space-y-5 pt-2">
                {lCopy.steps.map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center font-bold text-sm text-[#C084FC] shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-bold text-base">{item.title}</h4>
                      <p className="text-sm text-slate-300 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white text-[#17213B] p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bozor-gradient flex items-center justify-center text-white">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#101C45]">AI Business Advisor</h3>
                      <p className="text-xs text-slate-500">{lCopy.aiCardSub}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-purple-50 text-[#8538C8] text-xs font-semibold">
                    Live Engine
                  </span>
                </div>

                <div className="space-y-4 my-5">
                  <div className="bg-slate-100 rounded-2xl rounded-tr-sm p-3.5 ml-auto max-w-md text-sm">
                    {lCopy.aiQuestion}
                  </div>
                  <div className="bg-[#F6F7FB] border border-purple-100 rounded-2xl rounded-tl-sm p-4 space-y-2.5">
                    <p className="text-sm font-medium text-[#101C45]">
                      «Telefon aksessuarlari kategoriyasida narxlar va raqobat dinamikasida o&apos;zgarish kuzatilmoqda. Mahsulotning xarajatlarini hisobga olgan holda, narx strategiyangizni qayta ko&apos;rib chiqishingiz mumkin.»
                    </p>
                    <div className="grid sm:grid-cols-2 gap-2 pt-1">
                      <div className="bg-white rounded-xl p-2.5 border border-slate-100 text-xs">
                        <span className="font-bold text-[#8538C8]">Opportunity Score:</span> 86/100
                      </div>
                      <div className="bg-white rounded-xl p-2.5 border border-slate-100 text-xs">
                        <span className="font-bold text-emerald-600">{lCopy.aiPriceLabel}</span> 139 000 – 152 000 UZS
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-400 flex items-center gap-1.5">
                    <Gauge className="w-4 h-4 text-[#8538C8]" />
                    {lCopy.aiLangNote}
                  </span>
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8538C8] hover:underline"
                  >
                    {lCopy.aiTryBtn} <Send className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8538C8]">{lCopy.pricingTag}</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101C45] mt-2">{lCopy.pricingTitle}</h2>
          <p className="text-slate-600 mt-3">{lCopy.pricingSub}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {lCopy.plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-7 bg-white border transition flex flex-col justify-between ${
                plan.popular
                  ? 'border-[#8538C8] shadow-xl shadow-[#8538C8]/10 ring-1 ring-[#8538C8]'
                  : 'border-slate-200/80 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold tracking-wider text-[#101C45]">{plan.name}</span>
                  {plan.popular && (
                    <span className="px-2.5 py-0.5 rounded-full bozor-gradient text-white text-[11px] font-semibold">
                      {lCopy.popular}
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-[#101C45]">{plan.price}</span>
                  <span className="text-sm text-slate-500">{plan.period}</span>
                </div>
                <p className="text-sm text-slate-600 mt-2">{plan.desc}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#8538C8] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/register"
                className={`mt-8 block text-center py-3 rounded-xl font-semibold text-sm transition ${
                  plan.popular
                    ? 'bozor-gradient text-white shadow-md shadow-[#8538C8]/25 hover:opacity-95'
                    : 'bg-[#F6F7FB] text-[#101C45] hover:bg-slate-200/70'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ / About */}
      <section id="about" className="py-16 bg-white border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8538C8]">{lCopy.faqTag}</span>
            <h2 className="text-3xl font-extrabold text-[#101C45] mt-2">{lCopy.faqTitle}</h2>
          </div>

          <div className="space-y-3">
            {lCopy.faqs.map((item, idx) => (
              <div key={item.q} className="rounded-2xl border border-slate-200 bg-[#F6F7FB] overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between font-semibold text-[#101C45] cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#101C45] text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <BozorStatLogo variant="light" size="sm" />
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} BozorStat. {lCopy.footerRights}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <a href="#features" className="hover:text-white transition">{t.nav.features}</a>
            <a href="#pricing" className="hover:text-white transition">{t.nav.pricing}</a>
            <Link href="/login" className="hover:text-white transition">{t.nav.login}</Link>
            <Link href="/register" className="hover:text-white transition">{lCopy.footerRegister}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
