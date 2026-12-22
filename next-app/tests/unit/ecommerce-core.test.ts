import { describe, it, expect, beforeEach } from 'vitest';
import crypto from 'crypto';
import {
  formatPrice,
  getDiscountPercent,
  generateSlug,
  formatTimeSlotDisplay,
} from '@/utils';
import { useCartStore } from '@/stores/cartStore';
import { POST as verifyPaymentPOST } from '@/app/api/payments/verify/route';
import { getMergedProductsList } from '@/lib/serverProductStore';
import { checkRateLimit } from '@/lib/security/guard';
import { POST as conciergePOST } from '@/app/api/ai/cake-concierge/route';
import { GET as analyticsGET } from '@/app/api/analytics/summary/route';
import { GET as privacyGET } from '@/app/api/privacy/route';

describe('E-Commerce Utility Functions', () => {
  it('formats INR currency cleanly without decimals', () => {
    expect(formatPrice(599)).toBe('₹599');
    expect(formatPrice(1299)).toBe('₹1,299');
  });

  it('calculates discount percentage accurately and guards invalid compareAt', () => {
    expect(getDiscountPercent(599, 799)).toBe(25);
    expect(getDiscountPercent(799, 599)).toBe(0);
    expect(getDiscountPercent(599, 0)).toBe(0);
  });

  it('generates clean URL slugs', () => {
    expect(generateSlug('Belgian Chocolate Truffle!')).toBe('belgian-chocolate-truffle');
    expect(generateSlug('2-Step  Fresh Fruit Cake')).toBe('2-step-fresh-fruit-cake');
  });

  it('normalizes delivery timeslots to standard (No Fix Time) format', () => {
    expect(formatTimeSlotDisplay('Morning Slot (10:00 AM - 1:00 PM)')).toBe(
      '10:00 AM - 01:00 PM (No Fix Time)'
    );
    expect(formatTimeSlotDisplay('Evening Celebration - 6:00 PM - 9:00 PM')).toBe(
      '06:00 PM - 09:00 PM (No Fix Time)'
    );
  });
});

describe('Zustand Cart Store & Delivery Charge Math', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it('adds items, merges duplicate variants, and computes free delivery >= ₹999', () => {
    const store = useCartStore.getState();
    store.addItem({
      productId: 'cake-1',
      variantId: 'cake-1-500g',
      name: 'Chocolate Truffle',
      image: '/images/hero-cake.png',
      weight: '500g',
      price: 599,
      quantity: 1,
    });

    expect(useCartStore.getState().getItemCount()).toBe(1);
    expect(useCartStore.getState().getSubtotal()).toBe(599);
    expect(useCartStore.getState().getDeliveryCharge()).toBe(49);

    // Adding same variant increments quantity and crosses ₹999 free delivery threshold
    useCartStore.getState().addItem({
      productId: 'cake-1',
      variantId: 'cake-1-500g',
      name: 'Chocolate Truffle',
      image: '/images/hero-cake.png',
      weight: '500g',
      price: 599,
      quantity: 1,
    });

    expect(useCartStore.getState().getItemCount()).toBe(2);
    expect(useCartStore.getState().getSubtotal()).toBe(1198);
    expect(useCartStore.getState().getDeliveryCharge()).toBe(0);
  });

  it('updates quantity with floor of 1 and removes item cleanly', () => {
    const store = useCartStore.getState();
    store.addItem({
      productId: 'cake-2',
      variantId: 'cake-2-1kg',
      name: 'Red Velvet',
      image: '/images/red-velvet-cake.png',
      weight: '1kg',
      price: 1099,
      quantity: 1,
    });

    useCartStore.getState().updateQuantity('cake-2', 'cake-2-1kg', 0);
    expect(useCartStore.getState().items[0].quantity).toBe(1);

    useCartStore.getState().removeItem('cake-2', 'cake-2-1kg');
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});

describe('Razorpay Payment Signature Verification API', () => {
  it('accepts valid HMAC-SHA256 signature and rejects tampered signature', async () => {
    process.env.RAZORPAY_KEY_SECRET = 'test_secret_key_123';
    const orderId = 'order_Test123';
    const paymentId = 'pay_Test456';
    const validSig = crypto
      .createHmac('sha256', 'test_secret_key_123')
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    const okReq = new Request('http://localhost/api/payments/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        razorpay_signature: validSig,
      }),
    });
    const okRes = await verifyPaymentPOST(okReq);
    expect(okRes.status).toBe(200);
    expect((await okRes.json()).success).toBe(true);

    const badReq = new Request('http://localhost/api/payments/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        razorpay_signature: 'tampered_signature',
      }),
    });
    const badRes = await verifyPaymentPOST(badReq);
    expect(badRes.status).toBe(400);
    expect((await badRes.json()).success).toBe(false);
  });
});

describe('Server Product Store Integrity', () => {
  it('excludes deleted products (real-cake-22, real-cake-123) from merged catalog', () => {
    const products = getMergedProductsList();
    expect(products.length).toBeGreaterThan(50);
    const ids = new Set(products.map((p) => p.id));
    expect(ids.has('real-cake-22')).toBe(false);
    expect(ids.has('real-cake-123')).toBe(false);
  });
});

describe('Security, AI Concierge & Analytics APIs (Priorities 2, 3, 5)', () => {
  it('enforces sliding-window rate limits cleanly', () => {
    const key = `test-rl-${Date.now()}`;
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(false);
  });

  it('AI Cake Concierge parses budget & flavour and returns live matches', async () => {
    const req = new Request('http://localhost/api/ai/cake-concierge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: 'Chocolate cake under 1000' }),
    });
    const res = await conciergePOST(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.filters.maxPrice).toBe(1000);
    expect(json.filters.flavour).toBe('chocolate');
    expect(json.recommendations.length).toBeGreaterThan(0);
  });

  it('Analytics summary returns live catalog & order pipeline metrics', async () => {
    const res = await analyticsGET();
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.data.catalogStats.totalCakes).toBeGreaterThan(50);
  });

  it('GDPR privacy endpoint requires email or phone', async () => {
    const res = await privacyGET(new Request('http://localhost/api/privacy'));
    expect(res.status).toBe(400);
  });
});
