import { NextResponse } from 'next/server';
import demoStore from '@/lib/demoStore';
import { getSessionUser, checkRateLimit } from '@/lib/auth';
import { generateAIAdvisorReply } from '@/lib/ai/advisor';

export async function GET(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const conversations = demoStore.aiConversations.filter((c) => c.userId === session.sub);
  return NextResponse.json({ conversations });
}

export async function POST(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const rl = checkRateLimit(`ai:${session.sub}`, 20, 60000);   
  if (!rl.allowed) {
    return NextResponse.json({ error: 'Превышен лимит запросов к AI. Подождите минуту.' }, { status: 429 });
  }

  const body = await request.json();
  const prompt = String(body.prompt || '').trim();
  const language = body.language || 'ru';
  const conversationId = body.conversationId || null;

  if (prompt.length < 2) {
    return NextResponse.json({ error: 'Введите вопрос для AI-консультанта.' }, { status: 400 });
  }

  const reply = await generateAIAdvisorReply({
    prompt,
    language,
    userId: session.sub,
  });

  const now = new Date().toISOString();
  const userMsg = { role: 'user', content: prompt, createdAt: now };
  const assistantMsg = {
    role: 'assistant',
    content: reply.content,
    structured: reply.structured,
    createdAt: now,
  };

  let conv = conversationId
    ? demoStore.aiConversations.find((c) => c.id === conversationId && c.userId === session.sub)
    : null;

  if (!conv) {
    conv = {
      id: `conv-${Date.now()}`,
      userId: session.sub,
      title: prompt.slice(0, 48) + (prompt.length > 48 ? '...' : ''),
      providerUsed: reply.providerUsed,
      updatedAt: now,
      messages: [userMsg, assistantMsg],
    };
    demoStore.aiConversations.unshift(conv);
  } else {
    conv.messages.push(userMsg, assistantMsg);
    conv.updatedAt = now;
    conv.providerUsed = reply.providerUsed;
  }

  demoStore.history.unshift({
    id: `hist-${Date.now()}`,
    userId: session.sub,
    action: 'AI-консультация',
    target: prompt.slice(0, 60),
    module: 'AI Advisor',
    details: `Провайдер: ${reply.providerUsed}`,
    createdAt: now,
  });

  return NextResponse.json({
    conversation: conv,
    reply: assistantMsg,
  });
}
