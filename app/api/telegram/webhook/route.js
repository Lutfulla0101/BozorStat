import { NextResponse } from 'next/server';
import { handleTelegramUpdate } from '@/bot/telegramBot';

export async function POST(request) {
  try {
    const secret = request.headers.get('x-telegram-bot-api-secret-token');
    const expectedSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
    if (expectedSecret && secret && secret !== expectedSecret) {
      return NextResponse.json({ error: 'Invalid webhook secret' }, { status: 401 });
    }

    const update = await request.json();
    const result = await handleTelegramUpdate(update);

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (botToken && result.chatId && result.reply) {
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: result.chatId,
          text: result.reply,
          parse_mode: 'Markdown',
        }),
      }).catch(() => {});
    }

    return NextResponse.json({ ok: true, result });
  } catch (err) {
    console.error('[Telegram Webhook]', err);
    return NextResponse.json({ error: 'Webhook error' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    botConfigured: Boolean(process.env.TELEGRAM_BOT_TOKEN),
    commands: ['/start', '/link <email>', '/trends', '/alerts', '/ask <question>'],
  });
}
