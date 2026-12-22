export interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  gclid?: string;
  fbclid?: string;
  referrer?: string;
  landing_path?: string;
}

const STORAGE_KEY = 'cc_attribution_v1';

/**
 * Capture UTM & ad-click attribution parameters from URL on client load.
 */
export function captureAttribution(): AttributionData | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const utm_source = params.get('utm_source') || undefined;
    const utm_medium = params.get('utm_medium') || undefined;
    const utm_campaign = params.get('utm_campaign') || undefined;
    const gclid = params.get('gclid') || undefined;
    const fbclid = params.get('fbclid') || undefined;

    if (utm_source || utm_medium || utm_campaign || gclid || fbclid) {
      const payload: AttributionData = {
        utm_source: utm_source || (gclid ? 'google_ads' : fbclid ? 'meta_ads' : 'direct'),
        utm_medium,
        utm_campaign,
        gclid,
        fbclid,
        referrer: document.referrer || undefined,
        landing_path: window.location.pathname,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      return payload;
    }

    const existing = localStorage.getItem(STORAGE_KEY);
    return existing ? JSON.parse(existing) : { utm_source: 'direct', landing_path: window.location.pathname };
  } catch {
    return null;
  }
}

export function getStoredAttribution(): AttributionData {
  if (typeof window === 'undefined') return { utm_source: 'direct' };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { utm_source: 'direct' };
  } catch {
    return { utm_source: 'direct' };
  }
}

/**
 * Server-side conversion dispatcher (GA4 Measurement Protocol / Meta CAPI).
 * Gracefully no-ops if tracking credentials are not configured in env.
 */
export async function trackServerConversion(event: {
  eventName: 'purchase' | 'begin_checkout';
  orderNumber: string;
  valueInr: number;
  currency?: string;
  attribution?: AttributionData;
}): Promise<{ ga4Sent: boolean; metaSent: boolean }> {
  const gaId = process.env.GA4_MEASUREMENT_ID;
  const gaSecret = process.env.GA4_API_SECRET;
  const metaPixel = process.env.META_PIXEL_ID;
  const metaToken = process.env.META_CAPI_TOKEN;

  let ga4Sent = false;
  let metaSent = false;

  if (gaId && gaSecret) {
    try {
      const res = await fetch(
        `https://www.google-analytics.com/mp/collect?measurement_id=${gaId}&api_secret=${gaSecret}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            client_id: event.orderNumber,
            events: [
              {
                name: event.eventName,
                params: {
                  transaction_id: event.orderNumber,
                  value: event.valueInr,
                  currency: event.currency || 'INR',
                  source: event.attribution?.utm_source || 'direct',
                  campaign: event.attribution?.utm_campaign || 'none',
                },
              },
            ],
          }),
        }
      );
      ga4Sent = res.ok;
    } catch {
      ga4Sent = false;
    }
  }

  if (metaPixel && metaToken) {
    try {
      const res = await fetch(
        `https://graph.facebook.com/v19.0/${metaPixel}/events?access_token=${metaToken}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            data: [
              {
                event_name: event.eventName === 'purchase' ? 'Purchase' : 'InitiateCheckout',
                event_time: Math.floor(Date.now() / 1000),
                action_source: 'website',
                custom_data: {
                  currency: event.currency || 'INR',
                  value: event.valueInr,
                  order_id: event.orderNumber,
                },
              },
            ],
          }),
        }
      );
      metaSent = res.ok;
    } catch {
      metaSent = false;
    }
  }

  return { ga4Sent, metaSent };
}
