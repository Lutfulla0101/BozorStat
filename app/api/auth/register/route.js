import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import Subscription from '@/models/Subscription';
import demoStore from '@/lib/demoStore';
import { savePersistedState } from '@/lib/localPersist';
import { hashPassword, signToken, getCookieOptions, checkRateLimit } from '@/lib/auth';

export async function POST(request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'local';
    const rl = checkRateLimit(`register:${ip}`, 20, 60000);
    if (!rl.allowed) {
      return NextResponse.json({ error: 'Слишком много запросов. Попробуйте позже.' }, { status: 429 });
    }

    const body = await request.json();
    const fullName = String(body.fullName || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const businessName = String(body.businessName || '').trim();

    if (fullName.length < 2) {
      return NextResponse.json({ error: 'Укажите полное имя (минимум 2 символа).' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Некорректный формат email.' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'Пароль должен содержать минимум 6 символов.' }, { status: 400 });
    }
    if (businessName.length < 2) {
      return NextResponse.json({ error: 'Укажите название бизнеса или магазина.' }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);
    const { connected } = await connectDB();
    let userObj;

    if (connected) {
      const existing = await User.findOne({ email });
      if (existing) {
        return NextResponse.json({ error: 'Пользователь с таким email уже зарегистрирован.' }, { status: 409 });
      }
      const created = await User.create({
        fullName,
        email,
        passwordHash,
        businessName,
        role: 'user',
        plan: 'FREE',
      });
      await Subscription.create({
        userId: created._id,
        plan: 'FREE',
        status: 'active',
        aiCreditsLimit: 10,
        competitorLimit: 3,
      });
      userObj = {
        id: String(created._id),
        fullName: created.fullName,
        email: created.email,
        businessName: created.businessName,
        role: created.role,
        plan: created.plan,
        language: created.language,
      };
    } else {
      const existing = demoStore.users.find((u) => u.email === email);
      if (existing) {
        return NextResponse.json({ error: 'Пользователь с таким email уже зарегистрирован.' }, { status: 409 });
      }
      const newId = `user-${Date.now()}`;
      const newUser = {
        _id: newId,
        id: newId,
        fullName,
        email,
        passwordHash,
        businessName,
        role: 'user',
        plan: 'FREE',
        language: 'ru',
        telegramChatId: null,
        telegramUsername: null,
        createdAt: new Date().toISOString(),
      };
      demoStore.users.push(newUser);
      demoStore.subscriptions.push({
        userId: newId,
        plan: 'FREE',
        status: 'active',
        billingCycle: 'monthly',
        aiCreditsUsed: 0,
        aiCreditsLimit: 10,
        competitorLimit: 3,
        paymentConfigured: false,
      });
      savePersistedState(demoStore);
      userObj = {
        id: newId,
        fullName,
        email,
        businessName,
        role: 'user',
        plan: 'FREE',
        language: 'ru',
      };
    }

    const token = await signToken({
      sub: userObj.id,
      email: userObj.email,
      role: userObj.role,
      fullName: userObj.fullName,
      businessName: userObj.businessName,
    });

    const response = NextResponse.json({ user: userObj, token }, { status: 201 });
    response.cookies.set({ ...getCookieOptions(), value: token });
    return response;
  } catch (err) {
    console.error('[Register API]', err);
    return NextResponse.json({ error: 'Ошибка сервера при регистрации.' }, { status: 500 });
  }
}
