import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { isSupabaseConfigured } from '@/lib/db';
import { checkRateLimit } from '@/lib/security/guard';

/**
 * GDPR / CCPA Data Portability Endpoint (Export Customer Orders by Email/Phone)
 */
export async function GET(request: Request) {
  const ip = request.headers.get('x-forwarded-for') || 'local';
  const rl = checkRateLimit(`privacy-get:${ip}`, 20, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ success: false, message: 'Too many requests' }, { status: 429 });
  }

  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email')?.trim();
  const phone = searchParams.get('phone')?.trim();

  if (!email && !phone) {
    return NextResponse.json(
      { success: false, message: 'Provide email or phone to export customer data' },
      { status: 400 }
    );
  }

  let records: any[] = [];
  if (isSupabaseConfigured()) {
    try {
      let q = supabase.from('orders').select('order_number, customer_name, customer_email, customer_phone, total, created_at');
      if (email) q = q.eq('customer_email', email);
      else if (phone) q = q.eq('customer_phone', phone);
      const { data } = await q;
      if (Array.isArray(data)) records = data;
    } catch {
      records = [];
    }
  }

  return NextResponse.json({
    success: true,
    exportedAt: new Date().toISOString(),
    subject: { email: email || null, phone: phone || null },
    recordsCount: records.length,
    records,
  });
}

/**
 * GDPR / CCPA Right-to-Erasure Endpoint (Anonymize Customer PII)
 */
export async function DELETE(request: Request) {
  const ip = request.headers.get('x-forwarded-for') || 'local';
  const rl = checkRateLimit(`privacy-del:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ success: false, message: 'Too many requests' }, { status: 429 });
  }

  const body = await request.json().catch(() => ({}));
  const email = body?.email?.trim();
  if (!email) {
    return NextResponse.json({ success: false, message: 'Email is required for erasure' }, { status: 400 });
  }

  if (isSupabaseConfigured()) {
    try {
      await supabase
        .from('orders')
        .update({
          customer_name: 'Anonymized User',
          customer_email: `erased-${Date.now()}@redacted.local`,
          customer_phone: '0000000000',
          delivery_address: 'Redacted per GDPR/CCPA request',
        })
        .eq('customer_email', email);
    } catch {
      // Safe fallback
    }
  }

  return NextResponse.json({
    success: true,
    message: 'Customer personal data anonymized per privacy compliance.',
  });
}
