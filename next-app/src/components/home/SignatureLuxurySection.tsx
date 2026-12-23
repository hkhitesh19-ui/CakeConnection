'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Crown, Sparkles, Plus, Check, ArrowRight, MessageCircle, PenLine } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { useCartStore, useUIStore } from '@/stores';
import { whatsappConfig } from '@/config/site.config';
import { formatPrice } from '@/utils';
import type { Product } from '@/types';

const TOPPERS = ['Happy Birthday', 'Happy Anniversary', 'Best Mom / Dad', 'Custom Name Gold'];

function getImgUrl(p: Product): string {
  const first = p.images?.[0];
  if (!first) return '/images/hero-cake.png';
  return typeof first === 'string' ? first : first.url || '/images/hero-cake.png';
}

function getMinVariant(p: Product) {
  const vars = (p as any).product_variations || p.variants || [];
  const basePrice = Number((p as any).price) || 599;
  if (!Array.isArray(vars) || vars.length === 0) {
    return { id: `${p.id}-500g`, weight: '500g', price: basePrice };
  }
  const valid = vars.filter((v: any) => Number(v.price) > 0);
  const chosen = valid[0] || vars[0];
  return {
    id: chosen.id || `${p.id}-${chosen.weight || '500g'}`,
    weight: chosen.weight || '500g',
    price: Number(chosen.price) || basePrice,
  };
}

export default function SignatureLuxurySection() {
  const { products } = useProducts('cakes');
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useUIStore((s) => s.addToast);

  const [addedId, setAddedId] = useState<string | null>(null);
  const [cakeMessage, setCakeMessage] = useState('Happy Birthday Aarav');
  const [selectedTopper, setSelectedTopper] = useState(TOPPERS[0]);
  const [isEggless, setIsEggless] = useState(true);

  const signatureCakes = useMemo(() => {
    if (!Array.isArray(products)) return [];
    const prioritized = products.filter(
      (p) =>
        p.isAvailable !== false &&
        (p.isBestseller ||
          (p as any).is_bestseller ||
          /truffle|velvet|rasmalai|ferrero|belgian|royal|designer/i.test(p.name || ''))
    );
    return (prioritized.length >= 4 ? prioritized : products).slice(0, 4);
  }, [products]);

  const handleQuickAdd = (p: Product) => {
    const v = getMinVariant(p);
    addItem({
      productId: p.id,
      variantId: v.id,
      name: p.name,
      image: getImgUrl(p),
      weight: v.weight,
      price: v.price,
      quantity: 1,
      category: p.category,
      slug: p.slug,
    });
    setAddedId(p.id);
    addToast({ type: 'success', message: `${p.name} added to cart` });
    setTimeout(() => setAddedId(null), 1800);
  };

  const customWhatsAppUrl = `https://wa.me/${whatsappConfig.number}?text=${encodeURIComponent(
    `Hi CakeConnection! I want a Customized Luxury Cake:\n• Topper: ${selectedTopper}\n• Message on Cake: "${cakeMessage || 'Happy Celebration'}"\n• Dietary: ${isEggless ? '100% Eggless' : 'Regular'}\nPlease share design & price options.`
  )}`;

  return (
    <section className="py-12 lg:py-16 bg-gradient-to-b from-[#FFF9FB] via-white to-[#FFF7F9] border-y border-[#E9D5C3]/50">
      <div className="container-luxury space-y-12">
        {/* ── 1. Signature Luxury Collection ── */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2B1B17] text-[#F3D27A] text-[11px] font-semibold tracking-widest uppercase">
                <Crown size={13} /> Signature Boutique Collection
              </span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#2B1B17] tracking-tight">
                Handcrafted Luxury Creations
              </h2>
              <p className="mt-1 text-sm text-[#6B5652]">
                Belgian couverture chocolate, Madagascar vanilla &amp; 100% eggless patisserie craftsmanship.
              </p>
            </div>
            <Link
              href="/cakes"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#AD1457] hover:text-[#D81B60] transition-colors shrink-0"
            >
              Explore Full Collection <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {signatureCakes.map((cake) => {
              const v = getMinVariant(cake);
              const isAdded = addedId === cake.id;
              return (
                <div
                  key={cake.id}
                  className="group rounded-2xl bg-white border border-[#E9D5C3]/80 hover:border-[#C9A84C] shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <Link href={`/product/${cake.slug}`} className="relative aspect-square overflow-hidden bg-[#FFF9FB]">
                    <img
                      src={getImgUrl(cake)}
                      alt={cake.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#2B1B17]/90 text-[#F3D27A] text-[10px] font-semibold tracking-wider uppercase backdrop-blur-xs">
                      Signature
                    </span>
                  </Link>
                  <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-2.5">
                    <div>
                      <Link
                        href={`/product/${cake.slug}`}
                        className="text-sm sm:text-base font-semibold text-[#2B1B17] hover:text-[#D81B60] line-clamp-1 transition-colors"
                      >
                        {cake.name}
                      </Link>
                      <p className="text-xs text-[#6B5652] mt-0.5">{v.weight} • 100% Eggless</p>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-gray-100">
                      <span className="text-base sm:text-lg font-bold text-[#2B1B17]">
                        {formatPrice(v.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(cake)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#D81B60] hover:bg-[#AD1457] text-white shadow-xs'
                        }`}
                      >
                        {isAdded ? <Check size={13} /> : <Plus size={13} />}
                        {isAdded ? 'Added' : 'Add'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 2. Live Cake Personalization Preview Banner ── */}
        <div className="rounded-3xl bg-gradient-to-br from-[#2B1B17] via-[#1C1210] to-[#3B1524] text-white p-6 sm:p-8 lg:p-10 border border-[#C9A84C]/40 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 text-[#F3D27A] text-[11px] font-semibold uppercase tracking-widest">
                <Sparkles size={13} /> Live Personalization Studio
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold leading-tight">
                Personalize Your Celebration Cake
              </h3>
              <p className="text-sm text-white/75 max-w-xl">
                Apna custom message likhein, luxury topper select karein, aur instant preview dekhein — bilkul free custom piping har order ke sath.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#F3D27A] font-semibold flex items-center gap-1 mb-1">
                    <PenLine size={12} /> Message on Cake
                  </label>
                  <input
                    type="text"
                    maxLength={36}
                    value={cakeMessage}
                    onChange={(e) => setCakeMessage(e.target.value)}
                    placeholder="e.g. Happy Birthday Diya"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#F3D27A]"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#F3D27A] font-semibold block mb-1">
                    Topper &amp; Preference
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={selectedTopper}
                      onChange={(e) => setSelectedTopper(e.target.value)}
                      className="flex-1 px-3 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white focus:outline-none focus:border-[#F3D27A]"
                    >
                      {TOPPERS.map((t) => (
                        <option key={t} value={t} className="text-[#2B1B17]">
                          {t}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setIsEggless((v) => !v)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
                        isEggless
                          ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                          : 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                      }`}
                    >
                      {isEggless ? '100% Eggless' : 'Regular'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={customWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D81B60] hover:bg-[#AD1457] text-white text-sm font-semibold shadow-lg transition-colors"
                >
                  <MessageCircle size={16} /> Order Custom Cake on WhatsApp
                </a>
                <Link
                  href="/designer-cake-vadodara"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
                >
                  Browse Designer Cakes <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Live Editorial Preview Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-[#FFF9FB] text-[#2B1B17] p-5 border-2 border-[#C9A84C]/60 shadow-2xl text-center">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#2B1B17] text-[#F3D27A] text-[10px] font-bold uppercase tracking-widest mb-2">
                  {selectedTopper}
                </span>
                <div className="relative mx-auto w-40 h-40 rounded-full overflow-hidden border-4 border-[#E9D5C3] shadow-md">
                  <img
                    src="/images/hero-cake.png"
                    alt="Personalized Luxury Cake Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-3 px-3 py-2 rounded-xl bg-[#2B1B17]/5 border border-[#C9A84C]/40">
                  <p className="text-[10px] uppercase tracking-widest text-[#AD1457] font-semibold">
                    Live Cake Piping Preview
                  </p>
                  <p className="text-base sm:text-lg font-serif italic font-bold text-[#2B1B17] mt-0.5 break-words">
                    &ldquo;{cakeMessage.trim() || 'Happy Celebration'}&rdquo;
                  </p>
                </div>
                <p className="mt-2 text-[11px] text-[#6B5652]">
                  {isEggless ? '100% Pure Veg Eggless' : 'Classic Regular'} • Hand-piped fresh in Vadodara
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
