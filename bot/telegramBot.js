import demoStore, { CATEGORY_TRENDS_SEED } from '@/lib/demoStore';
import { generateAIAdvisorReply } from '@/lib/ai/advisor';
import { formatUZS } from '@/lib/scoring';

/**
 * Modular Telegram Bot command processor sharing BozorStat backend & store.
 * Can be invoked from /api/telegram/webhook or a standalone polling runner.
 */
export async function handleTelegramUpdate(update) {
  const message = update?.message;
  if (!message || !message.text) {
    return { ok: true, ignored: true };
  }

  const chatId = String(message.chat.id);
  const username = message.from?.username ? `@${message.from.username}` : '';
  const text = message.text.trim();
  const [commandRaw, ...args] = text.split(' ');
  const command = commandRaw.toLowerCase();
  const argText = args.join(' ').trim();

  const linkedUser = demoStore.users.find((u) => u.telegramChatId === chatId);

  if (command === '/start') {
    return {
      chatId,
      reply: [
        '📊 *BozorStat Bot* — ваш AI-ассистент для маркетплейсов Узбекистана (Uzum, Olcha, Asaxiy, Sello, ZoodMall).',
        '',
        'Доступные команды:',
        '/link <email> — привязать аккаунт BozorStat',
        '/trends — быстрые тренды и категории',
        '/alerts — уведомления по конкурентам',
        '/ask <вопрос> — AI-консультант по бизнесу',
      ].join('\n'),
    };
  }

  if (command === '/link') {
    if (!argText) {
      return { chatId, reply: 'Укажите email вашего аккаунта: `/link seller@bozorstat.uz`' };
    }
    const user = demoStore.users.find((u) => u.email.toLowerCase() === argText.toLowerCase());
    if (!user) {
      return { chatId, reply: `Аккаунт ${argText} не найден. Зарегистрируйтесь на платформе BozorStat.` };
    }
    user.telegramChatId = chatId;
    if (username) user.telegramUsername = username;
    return {
      chatId,
      reply: `✅ Аккаунт *${user.businessName}* (${user.email}) успешно привязан! Теперь вы будете получать уведомления о ценах конкурентов и трендах.`,
    };
  }

  if (command === '/trends') {
    const topCats = [...CATEGORY_TRENDS_SEED]
      .sort((a, b) => b.growth - a.growth)
      .slice(0, 4)
      .map((c, i) => `${i + 1}. *${c.name}* (+${c.growth}%, ср. цена ${formatUZS(c.avgPrice)})`);
    return {
      chatId,
      reply: ['🔥 *Топ растущих категорий:*', ...topCats].join('\n'),
    };
  }

  if (command === '/alerts') {
    const userId = linkedUser?._id || 'user-demo-1';
    const alerts = demoStore.notifications
      .filter((n) => n.userId === userId)
      .slice(0, 4)
      .map((n) => `• *${n.title}*: ${n.message}`);
    return {
      chatId,
      reply: alerts.length ? ['🔔 *Последние уведомления:*', ...alerts].join('\n') : 'Пока нет новых уведомлений.',
    };
  }

  if (command === '/ask') {
    if (!argText) {
      return { chatId, reply: 'Напишите вопрос после команды, например: `/ask Какие аксессуары сейчас растут?`' };
    }
    const aiReply = await generateAIAdvisorReply({
      prompt: argText,
      language: linkedUser?.language || 'ru',
      userId: linkedUser?._id || 'user-demo-1',
    });
    return {
      chatId,
      reply: `🤖 *BozorStat AI:*\n${aiReply.content}\n\n_${aiReply.structured?.pricingAdvice || ''}_`,
    };
  }

  return {
    chatId,
    reply: 'Неизвестная команда. Используйте /start, /trends, /alerts или /ask <вопрос>.',
  };
}
