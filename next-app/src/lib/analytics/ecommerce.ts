export type EcommerceEventName = 'view_item' | 'add_to_cart' | 'begin_checkout' | 'purchase';

export interface EcommerceEventPayload {
  currency?: string;
  value?: number;
  transaction_id?: string;
  items?: Array<{
    item_id: string;
    item_name: string;
    price: number;
    quantity?: number;
    item_variant?: string;
  }>;
}

const META_EVENT_MAP: Record<EcommerceEventName, string> = {
  view_item: 'ViewContent',
  add_to_cart: 'AddToCart',
  begin_checkout: 'InitiateCheckout',
  purchase: 'Purchase',
};

/**
 * Safely dispatches GA4 (gtag) & Meta Pixel (fbq) e-commerce events when configured.
 */
export function trackEcommerceEvent(event: EcommerceEventName, payload: EcommerceEventPayload): void {
  if (typeof window === 'undefined') return;
  const currency = payload.currency || 'INR';
  const value = Number(payload.value) || 0;

  try {
    const w = window as any;
    if (typeof w.gtag === 'function') {
      w.gtag('event', event, {
        currency,
        value,
        transaction_id: payload.transaction_id,
        items: payload.items,
      });
    }
    if (typeof w.fbq === 'function') {
      w.fbq('track', META_EVENT_MAP[event], {
        currency,
        value,
        content_ids: payload.items?.map((i) => i.item_id),
        content_type: 'product',
      });
    }
  } catch {
    // Non-blocking analytics
  }
}
