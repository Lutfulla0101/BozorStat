import { NextResponse } from 'next/server';
import demoStore from '@/lib/demoStore';
import { savePersistedState } from '@/lib/localPersist';
import { getSessionUser } from '@/lib/auth';

export const PLANS_CATALOG = [
  {
    id: 'FREE',
    name: 'FREE',
    priceUzs: 0,
    priceUsd: 0,
    aiCreditsLimit: 10,
    competitorLimit: 3,
    features: {
      ru: ['Базовый поиск товаров', 'Ограниченная аналитика рынка', '10 AI-консультаций в месяц', 'Калькулятор прибыли'],
      uz: ["Asosiy mahsulot qidiruvi", "Cheklangan bozor tahlili", "Oyiga 10 ta AI maslahat", "Foyda kalkulyatori"],
      en: ['Basic product search', 'Limited market analytics', '10 AI consultations / month', 'Profit calculator'],
    },
  },
  {
    id: 'PRO',
    name: 'PRO',
    priceUzs: 59990,
    priceUsd: 5,
    aiCreditsLimit: 100,
    competitorLimit: 25,
    popular: true,
    features: {
      ru: ['Расширенная аналитика 8 маркетплейсов', 'Мониторинг до 25 конкурентов', 'Opportunity Score (0–100)', '100 AI-консультаций в месяц'],
      uz: ['8 ta marketpleys kengaytirilgan tahlili', '25 tagacha raqobatchi nazorati', 'Opportunity Score (0–100)', 'Oyiga 100 ta AI maslahat'],
      en: ['Advanced 8-marketplace analytics', 'Track up to 25 competitors', 'Opportunity Score (0–100)', '100 AI consultations / month'],
    },
  },
  {
    id: 'BUSINESS',
    name: 'BUSINESS',
    priceUzs: 249990,
    priceUsd: 20,
    aiCreditsLimit: 1000,
    competitorLimit: 200,
    features: {
      ru: ['Полная аналитика и экспорт отчётов', 'До 200 конкурентов в реальном времени', 'Безлимитные AI-рекомендации', 'Приоритетная поддержка и API-доступ'],
      uz: ["To'liq tahlil va hisobotlar eksporti", '200 tagacha raqobatchilar monitoringi', 'Cheksiz AI tavsiyalar', "Ustuvor qo'llab-quvvatlash va API"],
      en: ['Full analytics & extended reports', 'Up to 200 tracked competitors', 'Extended AI recommendations', 'Priority features & API readiness'],
    },
  },
];

export async function GET(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ plans: PLANS_CATALOG, current: null });
  }
  const sub = demoStore.subscriptions.find((s) => s.userId === session.sub) || {
    userId: session.sub,
    plan: 'FREE',
    status: 'active',
    aiCreditsUsed: 0,
    aiCreditsLimit: 10,
    competitorLimit: 3,
    paymentConfigured: false,
  };
  return NextResponse.json({ plans: PLANS_CATALOG, current: sub });
}

export async function POST(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await request.json();
  const planId = String(body.plan || '').toUpperCase();
  const planMeta = PLANS_CATALOG.find((p) => p.id === planId);
  if (!planMeta) {
    return NextResponse.json({ error: 'Некорректный тарифный план.' }, { status: 400 });
  }

  let sub = demoStore.subscriptions.find((s) => s.userId === session.sub);
  if (!sub) {
    sub = { userId: session.sub, aiCreditsUsed: 0, billingCycle: 'monthly', paymentConfigured: false };
    demoStore.subscriptions.push(sub);
  }
  sub.plan = planMeta.id;
  sub.status = 'active';
  sub.aiCreditsLimit = planMeta.aiCreditsLimit;
  sub.competitorLimit = planMeta.competitorLimit;

  const user = demoStore.users.find((u) => (u._id || u.id) === session.sub);
  if (user) user.plan = planMeta.id;
  savePersistedState(demoStore);

  return NextResponse.json({
    subscription: sub,
    message: `Тариф переключён на ${planMeta.id}.`,
  });
}
