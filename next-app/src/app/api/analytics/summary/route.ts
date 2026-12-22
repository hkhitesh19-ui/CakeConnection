import { NextResponse } from 'next/server';
import { getMergedProductsList } from '@/lib/serverProductStore';
import { supabase } from '@/lib/supabase';
import { isSupabaseConfigured } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const products = getMergedProductsList();
    const cakes = products.filter((p) => p.category === 'cakes');

    const catalogStats = {
      totalProducts: products.length,
      totalCakes: cakes.length,
      bestsellers: cakes.filter((p) => p.isBestseller).length,
      express2hr: cakes.filter((p) =>
        (p.deliveryOptions || []).some((d: string) => /2\s*hr|express/i.test(d))
      ).length,
      sameDay: cakes.filter((p) =>
        (p.deliveryOptions || []).some((d: string) => /same-day/i.test(d))
      ).length,
      nextDay: cakes.filter((p) =>
        (p.deliveryOptions || []).some((d: string) => /next-day/i.test(d))
      ).length,
    };

    let orders: any[] = [];
    if (isSupabaseConfigured()) {
      try {
        const { data } = await supabase
          .from('orders')
          .select('id, total, order_status, payment_status, delivery_locality, created_at, utm_source')
          .order('created_at', { ascending: false })
          .limit(200);
        if (Array.isArray(data)) orders = data;
      } catch {
        orders = [];
      }
    }

    const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
    const aov = orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;

    // Channel attribution breakdown
    const channelMap = new Map<string, { channel: string; orders: number; revenue: number }>();
    for (const o of orders) {
      const ch = o.utm_source || 'direct';
      const cur = channelMap.get(ch) || { channel: ch, orders: 0, revenue: 0 };
      cur.orders += 1;
      cur.revenue += Number(o.total || 0);
      channelMap.set(ch, cur);
    }

    // Locality breakdown
    const localityMap = new Map<string, { locality: string; orders: number }>();
    for (const o of orders) {
      const loc = o.delivery_locality || 'Vadodara';
      const cur = localityMap.get(loc) || { locality: loc, orders: 0 };
      cur.orders += 1;
      localityMap.set(loc, cur);
    }

    return NextResponse.json({
      success: true,
      data: {
        catalogStats,
        orderMetrics: {
          totalOrders: orders.length,
          totalRevenue,
          aov,
          paidOrders: orders.filter((o) => o.payment_status === 'paid').length,
        },
        channels: Array.from(channelMap.values()),
        topLocalities: Array.from(localityMap.values())
          .sort((a, b) => b.orders - a.orders)
          .slice(0, 6),
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Analytics summary failed' },
      { status: 500 }
    );
  }
}
