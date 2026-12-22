import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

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
 * Verifies admin authentication cookie or x-admin-secret header.
 */
export async function isAdminAuthorized(request?: Request): Promise<boolean> {
  try {
    if (request) {
      const secretHeader = request.headers.get('x-admin-secret');
      const expected = process.env.ADMIN_PASSWORD || 'CakeAdmin@2026#';
      if (secretHeader && secretHeader === expected) return true;
    }
    const cookieStore = await cookies();
    const authCookie = cookieStore.get('admin_auth');
    return authCookie?.value === 'authenticated';
  } catch {
    return false;
  }
}

export function unauthorizedResponse() {
  return NextResponse.json(
    { success: false, message: 'Unauthorized: Admin authentication required' },
    { status: 401 }
  );
}
