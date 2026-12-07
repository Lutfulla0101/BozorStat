import { NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/auth';

export async function POST(request) {
  const ip = request.headers.get('x-forwarded-for') || 'local';
  const rl = checkRateLimit(`forgot:${ip}`, 10, 60000);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429 });
  }

  const body = await request.json();
  const email = String(body.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    message:
      'Если аккаунт с таким email существует, инструкция по сбросу пароля отправлена.',
  });
}
