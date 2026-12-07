import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { signToken, verifyToken, AUTH_COOKIE_NAME } from './jwt';

const COOKIE_NAME = AUTH_COOKIE_NAME;

export { signToken, verifyToken, AUTH_COOKIE_NAME };

export async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function verifyPassword(password, hash) {
  if (!password || !hash) return false;
  return bcrypt.compare(password, hash);
}

export async function getSessionUser(request = null) {
  try {
    let token = null;
    if (request) {
      const authHeader = request.headers.get('authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.slice(7);
      } else {
        const cookieHeader = request.cookies?.get(COOKIE_NAME);
        token = cookieHeader?.value || null;
      }
    }
    if (!token) {
      const cookieStore = await cookies();
      token = cookieStore.get(COOKIE_NAME)?.value || null;
    }
    if (!token) return null;
    return await verifyToken(token);
  } catch {
    return null;
  }
}

export function getCookieOptions() {
  return {
    name: COOKIE_NAME,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  };
}

// Simple in-memory rate limiter for API routes
const rateLimitMap = new Map();

export function checkRateLimit(key, limit = 60, windowMs = 60000) {
  const now = Date.now();
  const entry = rateLimitMap.get(key) || { count: 0, resetAt: now + windowMs };
  if (now > entry.resetAt) {
    entry.count = 1;
    entry.resetAt = now + windowMs;
    rateLimitMap.set(key, entry);
    return { allowed: true, remaining: limit - 1 };
  }
  entry.count += 1;
  rateLimitMap.set(key, entry);
  if (entry.count > limit) {
    return { allowed: false, remaining: 0, retryAfterMs: entry.resetAt - now };
  }
  return { allowed: true, remaining: limit - entry.count };
}
