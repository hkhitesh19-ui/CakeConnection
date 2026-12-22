import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name || '').trim();
    const flavour = String(body?.flavour || 'Chocolate').trim();
    const price = Number(body?.price || 599);

    if (!name) {
      return NextResponse.json({ success: false, message: 'Product name is required' }, { status: 400 });
    }

    const seoTitle = `${name} | 100% Eggless Delivery in Vadodara | CakeConnection`;
    const metaDescription = `Order fresh ${name} (${flavour}) online in Vadodara starting at ₹${price}. 100% pure veg & eggless live bakery with same-day & 2-hr express delivery.`;
    const whatsappPitch = `🎂 *${name}* — 100% Eggless Live Cake\n✨ Flavour: ${flavour}\n💰 Starting at ₹${price}\n🚀 Same-Day & Midnight Delivery across Vadodara\n👉 Order now at https://cakeconnection.in`;

    return NextResponse.json({
      success: true,
      data: { seoTitle, metaDescription, whatsappPitch },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'SEO brief failed' },
      { status: 500 }
    );
  }
}
