import { NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import demoStore from '@/lib/demoStore';
import { savePersistedState } from '@/lib/localPersist';

export async function GET(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  const { connected } = await connectDB();
  let user = null;

  if (connected) {
    const doc = await User.findById(session.sub).lean();
    if (doc) {
      user = {
        id: String(doc._id),
        fullName: doc.fullName,
        email: doc.email,
        businessName: doc.businessName,
        role: doc.role,
        plan: doc.plan,
        language: doc.language || 'ru',
        telegramUsername: doc.telegramUsername || null,
      };
    }
  } else {
    const found = demoStore.users.find((u) => (u._id || u.id) === session.sub);
    if (found) {
      user = {
        id: found._id || found.id,
        fullName: found.fullName,
        email: found.email,
        businessName: found.businessName,
        role: found.role,
        plan: found.plan,
        language: found.language || 'ru',
        telegramUsername: found.telegramUsername || null,
      };
    }
  }

  if (!user) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  return NextResponse.json({ user });
}

export async function PATCH(request) {
  const session = await getSessionUser(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { connected } = await connectDB();

  if (connected) {
    const updated = await User.findByIdAndUpdate(
      session.sub,
      {
        ...(body.fullName ? { fullName: String(body.fullName).trim() } : {}),
        ...(body.businessName ? { businessName: String(body.businessName).trim() } : {}),
        ...(body.language ? { language: body.language } : {}),
        ...(body.telegramUsername !== undefined ? { telegramUsername: body.telegramUsername } : {}),
      },
      { new: true }
    ).lean();
    return NextResponse.json({
      user: {
        id: String(updated._id),
        fullName: updated.fullName,
        email: updated.email,
        businessName: updated.businessName,
        role: updated.role,
        plan: updated.plan,
        language: updated.language,
        telegramUsername: updated.telegramUsername,
      },
    });
  }

  const user = demoStore.users.find((u) => (u._id || u.id) === session.sub);
  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }
  if (body.fullName) user.fullName = String(body.fullName).trim();
  if (body.businessName) user.businessName = String(body.businessName).trim();
  if (body.language) user.language = body.language;
  if (body.telegramUsername !== undefined) user.telegramUsername = body.telegramUsername;
  savePersistedState(demoStore);

  return NextResponse.json({
    user: {
      id: user._id || user.id,
      fullName: user.fullName,
      email: user.email,
      businessName: user.businessName,
      role: user.role,
      plan: user.plan,
      language: user.language,
      telegramUsername: user.telegramUsername,
    },
  });
}
