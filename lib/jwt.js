import { SignJWT, jwtVerify } from 'jose';

export const AUTH_COOKIE_NAME = 'bozorstat_token';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'bozorstat-local-dev-secret-key-2026'
);

export async function signToken(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET);
}

export async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch {
    return null;
  }
}
