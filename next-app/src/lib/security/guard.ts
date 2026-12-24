import crypto from 'crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function getSessionSecret(): string | null {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || null;
}

export function signAdminSession(): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;
  const payload = `admin.${Date.now()}`;
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

export function verifyAdminSession(token: string | undefined): boolean {
  const secret = getSessionSecret();
  if (!secret || !token) return false;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'admin') return false;
  const payload = `${parts[0]}.${parts[1]}`;
  const sig = parts[2];
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

/**
 * Sliding-window in-memory rate limiter for API protection.
 */
export function checkRateLimit(
  key: string,
  limit: number = 30,
  windowMs: number = 60_000
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(key);

  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }

  if (bucket.count >= limit) {
    return { allowed: false, remaining: 0 };
  }

  bucket.count += 1;
  return { allowed: true, remaining: limit - bucket.count };
}

/**
 * Verifies signed httpOnly admin cookie or x-admin-secret header.
 */
export async function isAdminAuthorized(request?: Request): Promise<boolean> {
  try {
    if (request) {
      const secretHeader = request.headers.get('x-admin-secret');
      const expected = process.env.ADMIN_PASSWORD;
      if (secretHeader && expected) {
        const hdrBuf = Buffer.from(secretHeader, 'utf8');
        const expBuf = Buffer.from(expected, 'utf8');
        if (hdrBuf.length === expBuf.length && crypto.timingSafeEqual(hdrBuf, expBuf)) {
          return true;
        }
      }
    }
    const cookieStore = await cookies();
    const authCookie = cookieStore.get('admin_auth');
    return verifyAdminSession(authCookie?.value);
  } catch {
    return false;
  }
}

export function isAgentForgeAuthorized(request: Request): { ok: boolean; status: number; message: string } {
  const expected = process.env.AGENTFORGE_ORDER_TOKEN;
  if (!expected) {
    return { ok: false, status: 500, message: 'AGENTFORGE_ORDER_TOKEN is not configured' };
  }
  const auth = request.headers.get('authorization') || '';
  if (!auth.startsWith('Bearer ')) {
    return { ok: false, status: 401, message: 'Missing bearer token' };
  }
  const token = auth.slice(7);
  const tokBuf = Buffer.from(token, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (tokBuf.length !== expBuf.length || !crypto.timingSafeEqual(tokBuf, expBuf)) {
    return { ok: false, status: 401, message: 'Invalid bearer token' };
  }
  return { ok: true, status: 200, message: 'ok' };
}

export function unauthorizedResponse() {
  return NextResponse.json(
    { success: false, message: 'Unauthorized: Admin authentication required' },
    { status: 401 }
  );
}
