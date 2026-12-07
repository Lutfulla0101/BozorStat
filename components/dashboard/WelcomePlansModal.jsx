'use client';

import { useState } from 'react';
import {
  X,
  Sparkles,
  BarChart3,
  Users,
  Gauge,
  Calculator,
  FileSpreadsheet,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';
import { useAuth } from '@/components/AuthContext';

const MODAL_COPY = {
  ru: {
    title: 'Выберите тарифный план',
    continueFree: 'Продолжить бесплатно',
    perMonth: '/ мес',
    activating: 'Активация...',
    pro: {
      name: 'PRO',
      subtitle: 'Для активных продавцов на маркетплейсах',
      price: '59 990 UZS',
      cta: 'Выбрать PRO',
      features: [
        { icon: BarChart3, text: 'Расширенная аналитика 8 маркетплейсов (Uzum, WB, Ozon, Listee, Olcha, Asaxiy)' },
        { icon: Users, text: 'Мониторинг до 25 конкурентов с историей цен' },
        { icon: Gauge, text: 'Opportunity Score (0–100) для поиска перспективных ниш' },
        { icon: Sparkles, text: '100 консультаций AI бизнес-советника в месяц' },
        { icon: Calculator, text: 'Калькулятор прибыли и учёт комиссий всех площадок' },
      ],
    },
    business: {
      name: 'BUSINESS',
      subtitle: 'Для растущих команд, брендов и дистрибьюторов',
      price: '249 990 UZS',
      cta: 'Выбрать BUSINESS',
      badge: 'Максимум возможностей',
      features: [
        { icon: Zap, text: 'Полная аналитика рынка и трендов по всем категориям' },
        { icon: Users, text: 'Отслеживание до 200 конкурентов одновременно' },
        { icon: Sparkles, text: 'Расширенные AI-рекомендации (до 1000 запросов в месяц)' },
        { icon: FileSpreadsheet, text: 'Расширенные отчёты, история аналитики и сравнение 8 площадок' },
        { icon: ShieldCheck, text: 'Приоритетная поддержка и готовность к API-интеграциям' },
      ],
    },
    footerNote: 'Вы можете закрыть это окно (✕) и продолжить работу.',
  },
  uz: {
    title: 'Tarif rejangizni tanlang',
    continueFree: 'Bepul davom etish',
    perMonth: '/ oyiga',
    activating: 'Faollashtirilmoqda...',
    pro: {
      name: 'PRO',
      subtitle: 'Marketpleyslardagi faol sotuvchilar uchun',
      price: '59 990 UZS',
      cta: 'PRO ni tanlash',
      features: [
        { icon: BarChart3, text: '8 ta marketpleys tahlili (Uzum, WB, Ozon, Listee, Olcha, Asaxiy)' },
        { icon: Users, text: '25 tagacha raqobatchini narx tarixi bilan kuzatish' },
        { icon: Gauge, text: 'Istiqbolli tovarlarni topish uchun Opportunity Score (0–100)' },
        { icon: Sparkles, text: 'Oyiga 100 ta AI biznes-maslahat' },
        { icon: Calculator, text: 'Barcha marketpleys komissiyalari bilan foyda kalkulyatori' },
      ],
    },
    business: {
      name: 'BUSINESS',
      subtitle: "O'sayotgan jamoalar, brendlar va distribyutorlar uchun",
      price: '249 990 UZS',
      cta: 'BUSINESS ni tanlash',
      badge: 'Maksimal imkoniyatlar',
      features: [
        { icon: Zap, text: "Barcha kategoriyalar bo'yicha to'liq bozor va trend tahlili" },
        { icon: Users, text: 'Bir vaqtning o‘zida 200 tagacha raqobatchi monitoringi' },
        { icon: Sparkles, text: "Kengaytirilgan AI-tavsiyalar (oyiga 1000 tagacha so'rov)" },
        { icon: FileSpreadsheet, text: 'Kengaytirilgan hisobotlar, tahlil tarixi va 8 ta platforma taqqoslash' },
        { icon: ShieldCheck, text: "Ustuvor qo'llab-quvvatlash va API integratsiya tayyorligi" },
      ],
    },
    footerNote: "O'ng yuqori burchakdagi ✕ tugmasi orqali oynani yopib, ishni davom ettirishingiz mumkin.",
  },
  en: {
    title: 'Choose your plan',
    continueFree: 'Continue for free',
    perMonth: '/ mo',
    activating: 'Activating...',
    pro: {
      name: 'PRO',
      subtitle: 'For active marketplace sellers',
      price: '59 990 UZS',
      cta: 'Select PRO',
      features: [
        { icon: BarChart3, text: 'Advanced analytics across 8 marketplaces (Uzum, WB, Ozon, Listee, Olcha, Asaxiy)' },
        { icon: Users, text: 'Monitor up to 25 competitors with price history' },
        { icon: Gauge, text: 'Opportunity Score (0–100) for high-potential niches' },
        { icon: Sparkles, text: '100 AI Business Advisor consultations / month' },
        { icon: Calculator, text: 'Unit-economics Profit Calculator with marketplace fee presets' },
      ],
    },
    business: {
      name: 'BUSINESS',
      subtitle: 'For growing teams, brands & distributors',
      price: '249 990 UZS',
      cta: 'Select BUSINESS',
      badge: 'Full Intelligence',
      features: [
        { icon: Zap, text: 'Complete market & trend analytics across all categories' },
        { icon: Users, text: 'Track up to 200 competitors simultaneously' },
        { icon: Sparkles, text: 'Extended AI recommendations (up to 1,000 requests / month)' },
        { icon: FileSpreadsheet, text: 'Extended reports, analytics history & 8-marketplace comparison' },
        { icon: ShieldCheck, text: 'Priority support & API integration readiness' },
      ],
    },
    footerNote: 'Click ✕ in the top-right corner to close this offer and continue.',
  },
};

export default function WelcomePlansModal({ open, onClose }) {
  const { language } = useLanguage();
  const { refreshUser } = useAuth();
  const [loadingPlan, setLoadingPlan] = useState('');

  if (!open) return null;

  const c = MODAL_COPY[language] || MODAL_COPY.ru;

  const handleSelectPlan = async (planId) => {
    setLoadingPlan(planId);
    try {
      await fetch('/api/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: planId }),
      });
      await refreshUser();
      onClose();
    } finally {
      setLoadingPlan('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0A1026]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl my-6 rounded-3xl bg-[#101C45] border border-white/15 shadow-2xl p-6 sm:p-8 text-white">
        {/* Top-right X close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white flex items-center justify-center transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-7 pr-6 sm:pr-0">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{c.title}</h2>
        </div>

        {/* Plan Cards */}
        <div className="grid md:grid-cols-2 gap-5">
          {/* PRO Plan */}
          <div className="rounded-2xl bg-[#162252] border border-white/15 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-extrabold text-white">{c.pro.name}</span>
              </div>
              <p className="text-xs text-slate-300 mt-1">{c.pro.subtitle}</p>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-white">{c.pro.price}</span>
                <span className="text-xs text-slate-300">{c.perMonth}</span>
              </div>

              <button
                type="button"
                disabled={Boolean(loadingPlan)}
                onClick={() => handleSelectPlan('PRO')}
                className="mt-5 w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-sm font-semibold text-white transition cursor-pointer disabled:opacity-60"
              >
                {loadingPlan === 'PRO' ? c.activating : c.pro.cta}
              </button>

              <ul className="mt-6 space-y-3">
                {c.pro.features.map((f) => {
                  const Icon = f.icon;
                  return (
                    <li key={f.text} className="flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed">
                      <Icon className="w-4 h-4 text-[#C084FC] shrink-0 mt-0.5" />
                      <span>{f.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* BUSINESS Plan */}
          <div className="rounded-2xl bg-gradient-to-b from-[#1E2E6E] to-[#172152] border-2 border-[#913BD0] p-6 flex flex-col justify-between shadow-xl shadow-[#8538C8]/25 relative">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-lg font-extrabold text-white">{c.business.name}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#913BD0] text-white text-[11px] font-bold">
                  {c.business.badge}
                </span>
              </div>
              <p className="text-xs text-slate-200 mt-1">{c.business.subtitle}</p>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-white">{c.business.price}</span>
                <span className="text-xs text-slate-200">{c.perMonth}</span>
              </div>

              <button
                type="button"
                disabled={Boolean(loadingPlan)}
                onClick={() => handleSelectPlan('BUSINESS')}
                className="mt-5 w-full py-2.5 px-4 rounded-xl bozor-gradient text-sm font-semibold text-white shadow-lg shadow-[#8538C8]/30 hover:opacity-95 transition cursor-pointer disabled:opacity-60"
              >
                {loadingPlan === 'BUSINESS' ? c.activating : c.business.cta}
              </button>

              <ul className="mt-6 space-y-3">
                {c.business.features.map((f) => {
                  const Icon = f.icon;
                  return (
                    <li key={f.text} className="flex items-start gap-2.5 text-xs text-slate-100 leading-relaxed">
                      <Icon className="w-4 h-4 text-[#E9D5FF] shrink-0 mt-0.5" />
                      <span>{f.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center space-y-2">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold text-purple-300 hover:text-white underline cursor-pointer"
          >
            {c.continueFree}
          </button>
          <p className="text-[11px] text-slate-400">{c.footerNote}</p>
        </div>
      </div>
    </div>
  );
}
