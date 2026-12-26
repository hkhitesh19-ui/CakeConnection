import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    const secret = process.env.RAZORPAY_KEY_SECRET;

    if (!secret) {
      throw new Error('Razorpay secret key not configured.');
    }

    const generatedSignature = crypto
      .createHmac('sha256', secret)
      .update(razorpay_order_id + '|' + razorpay_payment_id)
      .digest('hex');

    if (generatedSignature !== razorpay_signature) {
      // Fallback: verify directly with Razorpay Payments API (handles key-rotation grace window)
      const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (keyId && razorpay_payment_id && razorpay_order_id) {
        const auth = Buffer.from(`${keyId}:${secret}`).toString('base64');
        const rzpRes = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpay_payment_id)}`, {
          headers: { Authorization: `Basic ${auth}` },
          cache: 'no-store',
        });
        if (rzpRes.ok) {
          const payment = await rzpRes.json();
          if (
            payment.order_id === razorpay_order_id &&
            (payment.status === 'captured' || payment.status === 'authorized')
          ) {
            console.warn('Payment verified via Razorpay API fallback:', razorpay_payment_id);
            return NextResponse.json({
              success: true,
              message: 'Payment verified via Razorpay API',
              verifiedVia: 'api_fallback',
            });
          }
        }
      }
      return NextResponse.json({ success: false, message: 'Invalid payment signature' }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: 'Payment verified successfully',
    });
  } catch (error: any) {
    console.error('Verify payment error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Payment verification failed' },
      { status: 500 }
    );
  }
}
