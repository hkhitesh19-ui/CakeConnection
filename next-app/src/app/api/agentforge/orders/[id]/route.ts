import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { isSupabaseConfigured } from '@/lib/db';
import { checkRateLimit, isAgentForgeAuthorized } from '@/lib/security/guard';

/**
 * AgentForge orders.lookup adapter (GET /api/agentforge/orders/[id]).
 * Protected by AGENTFORGE_ORDER_TOKEN bearer auth. Returns minimal non-PII status JSON.
 */
export async function GET(
  request: Request,
  props: { params: Promise<{ id: string }> }
) {
  const auth = isAgentForgeAuthorized(request);
  if (!auth.ok) {
    return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  }

  const rl = checkRateLimit('agentforge:orders', 60, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ success: false, message: 'Rate limit exceeded' }, { status: 429 });
  }

  const { id } = await props.params;
  const cleanId = (id || '').trim();
  if (!cleanId || cleanId.length > 64) {
    return NextResponse.json({ success: false, message: 'Invalid order id' }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ success: false, message: 'Order database not configured' }, { status: 503 });
  }

  const candidates = cleanId.toUpperCase().startsWith('CC-') ? [cleanId] : [cleanId, `CC-${cleanId}`];
  const { data, error } = await supabase
    .from('orders')
    .select('order_number, order_status, payment_status, delivery_date, delivery_slot')
    .in('order_number', candidates)
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error('[agentforge/orders] Supabase error:', error);
    return NextResponse.json({ success: false, message: 'Database lookup failed' }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ success: false, message: 'Order not found' }, { status: 404 });
  }

  return NextResponse.json({
    orderId: data.order_number,
    status: data.order_status || 'pending',
    carrier: 'CakeConnection Local Delivery',
    tracking: data.payment_status ? `payment:${data.payment_status}` : null,
    eta: [data.delivery_date, data.delivery_slot].filter(Boolean).join(' · ') || null,
  });
}
