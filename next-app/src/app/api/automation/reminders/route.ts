import { NextResponse } from 'next/server';
import { isAdminAuthorized, unauthorizedResponse } from '@/lib/security/guard';
import { dispatchRetentionReminder } from '@/lib/automation/notifications';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  if (!(await isAdminAuthorized(request))) return unauthorizedResponse();
  try {
    const body = await request.json();
    const { type, customerName, customerEmail, customerPhone, occasionLabel, cartSubtotal } = body;

    if (type !== 'abandoned_cart' && type !== 'occasion_reminder') {
      return NextResponse.json(
        { success: false, message: 'type must be abandoned_cart or occasion_reminder' },
        { status: 400 }
      );
    }

    const result = await dispatchRetentionReminder({
      type,
      customerName,
      customerEmail,
      customerPhone,
      occasionLabel,
      cartSubtotal,
    });

    return NextResponse.json({
      success: true,
      dispatched: result,
      message: 'Retention reminder processed',
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
