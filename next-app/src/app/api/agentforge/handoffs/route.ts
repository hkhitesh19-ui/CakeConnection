import { NextResponse } from 'next/server';
import { checkRateLimit, isAgentForgeAuthorized } from '@/lib/security/guard';

/**
 * AgentForge support.create_handoff adapter (POST /api/agentforge/handoffs).
 * Protected by AGENTFORGE_ORDER_TOKEN bearer auth. Creates a deterministic escalation ticket ID.
 */
export async function POST(request: Request) {
  const auth = isAgentForgeAuthorized(request);
  if (!auth.ok) {
    return NextResponse.json({ success: false, message: auth.message }, { status: auth.status });
  }

  const rl = checkRateLimit('agentforge:handoffs', 30, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ success: false, message: 'Rate limit exceeded' }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: 'Invalid JSON body' }, { status: 400 });
  }

  const question = typeof body.question === 'string' ? body.question.trim() : '';
  const reason = typeof body.reason === 'string' ? body.reason.trim() : 'unresolved';
  const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : null;

  if (!question || question.length > 2000) {
    return NextResponse.json({ success: false, message: 'question is required (max 2000 chars)' }, { status: 400 });
  }

  const ticketId = `CC-TKT-${Date.now()}`;
  console.log('[agentforge/handoffs] ticket created', { ticketId, reason, orderId });

  return NextResponse.json({
    ticketId,
    queue: 'cakeconnection-support',
    status: 'escalated',
  });
}
