import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import demoStore from '@/lib/demoStore';
import { verifyPassword, signToken, getCookieOptions, checkRateLimit } from '@/lib/auth';

export async function POST(request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'local';
    const rl = checkRateLimit(`login:${ip}`, 30, 60000);
    if (!rl.allowed) {
      return NextResponse.json({ error: 'Слишком много попыток входа. Подождите минуту.' }, { status: 429 });
    }

    const body = await request.json();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!email || !password) {
      return NextResponse.json({ error: 'Введите email и пароль.' }, { status: 400 });
    }

    const { connected } = await connectDB();
    let userRecord = null;

    if (connected) {
      userRecord = await User.findOne({ email }).select('+passwordHash');
    } else {
      userRecord = demoStore.users.find((u) => u.email === email);
    }

    if (!userRecord) {
      return NextResponse.json({ error: 'Неверный email или пароль.' }, { status: 401 });
    }

    const isValid = await verifyPassword(password, userRecord.passwordHash);
    if (!isValid) {
      return NextResponse.json({ error: 'Неверный email или пароль.' }, { status: 401 });
    }

    const userObj = {
      id: String(userRecord._id || userRecord.id),
      fullName: userRecord.fullName,
      email: userRecord.email,
      businessName: userRecord.businessName,
      role: userRecord.role,
      plan: userRecord.plan,
      language: userRecord.language || 'ru',
      telegramUsername: userRecord.telegramUsername || null,
    };

    const token = await signToken({
      sub: userObj.id,
      email: userObj.email,
      role: userObj.role,
      fullName: userObj.fullName,
      businessName: userObj.businessName,
    });

    const response = NextResponse.json({ user: userObj, token });
    response.cookies.set({ ...getCookieOptions(), value: token });
    return response;
  } catch (err) {
    console.error('[Login API]', err);
    return NextResponse.json({ error: 'Ошибка сервера при входе.' }, { status: 500 });
  }
}
