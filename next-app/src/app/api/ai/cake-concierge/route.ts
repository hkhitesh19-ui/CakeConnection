import { NextResponse } from 'next/server';
import { getMergedProductsList } from '@/lib/serverProductStore';

export const dynamic = 'force-dynamic';

interface ConciergeFilters {
  maxPrice?: number;
  flavour?: string;
  delivery?: '2hr' | 'same-day' | 'next-day';
  occasion?: string;
}

function parseNaturalQuery(query: string): ConciergeFilters {
  const q = query.toLowerCase();
  const filters: ConciergeFilters = {};

  // Extract budget like "under 1000", "below 800", "rs 1500", "₹1200"
  const priceMatch = q.match(/(?:under|below|max|upto|rs\.?|₹)\s*(\d{3,5})/i) || q.match(/(\d{3,5})\s*(?:rs|inr|rupees)/i);
  if (priceMatch) {
    filters.maxPrice = parseInt(priceMatch[1], 10);
  }

  // Extract flavour keywords
  const flavours = ['chocolate', 'truffle', 'black forest', 'blackforest', 'red velvet', 'pineapple', 'strawberry', 'butterscotch', 'rasmalai', 'fruit', 'vanilla', 'blueberry', 'kitkat'];
  for (const fl of flavours) {
    if (q.includes(fl)) {
      filters.flavour = fl === 'blackforest' ? 'black forest' : fl;
      break;
    }
  }

  // Extract delivery urgency
  if (/2\s*hr|2\s*hour|urgent|express|fast|quick/i.test(q)) {
    filters.delivery = '2hr';
  } else if (/next\s*day|tomorrow/i.test(q)) {
    filters.delivery = 'next-day';
  } else if (/same\s*day|today/i.test(q)) {
    filters.delivery = 'same-day';
  }

  // Extract occasion
  const occasions = ['birthday', 'anniversary', 'wedding', 'kids', 'valentine', 'mom', 'dad'];
  for (const occ of occasions) {
    if (q.includes(occ)) {
      filters.occasion = occ;
      break;
    }
  }

  return filters;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const query = String(body?.query || '').trim();
    if (!query) {
      return NextResponse.json({ success: false, message: 'Query is required' }, { status: 400 });
    }

    const filters = parseNaturalQuery(query);
    const cakes = getMergedProductsList().filter((p) => p.category === 'cakes' && p.isAvailable);

    const scored = cakes
      .map((cake) => {
        let score = 0;
        const name = (cake.name || '').toLowerCase();
        const flavour = (cake.flavour || '').toLowerCase();
        const tags = Array.isArray(cake.tags) ? cake.tags.join(' ').toLowerCase() : '';
        const opts: string[] = Array.isArray(cake.deliveryOptions) ? cake.deliveryOptions : ['same-day'];
        const basePrice = Number(cake.variants?.[0]?.price || cake.price || 0);

        if (filters.maxPrice && basePrice > 0) {
          if (basePrice <= filters.maxPrice) score += 3;
          else score -= 4;
        }
        if (filters.flavour) {
          if (name.includes(filters.flavour) || flavour.includes(filters.flavour)) score += 5;
        }
        if (filters.delivery) {
          if (opts.some((d) => d.toLowerCase().includes(filters.delivery!))) score += 3;
        }
        if (filters.occasion) {
          if (name.includes(filters.occasion) || tags.includes(filters.occasion)) score += 2;
        }
        if (cake.isBestseller) score += 1;

        return { cake, score, basePrice };
      })
      .filter((item) => item.score >= 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((item) => ({
        id: item.cake.id,
        slug: item.cake.slug,
        name: item.cake.name,
        price: item.basePrice,
        image: item.cake.images?.[0]?.url || '/images/hero-cake.png',
        weight: item.cake.variants?.[0]?.weight || '500g',
        deliveryOptions: item.cake.deliveryOptions || ['same-day'],
      }));

    return NextResponse.json({
      success: true,
      filters,
      summary: `Found ${scored.length} 100% eggless cake matches${filters.maxPrice ? ` under ₹${filters.maxPrice}` : ''}${filters.flavour ? ` in ${filters.flavour}` : ''}.`,
      recommendations: scored,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Concierge failed' },
      { status: 500 }
    );
  }
}
