'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Sparkles, Check, ShoppingBag, MessageCircle, ArrowLeft, Crown, PenLine } from 'lucide-react';
import { Container } from '@/components/ui';
import { useCartStore, useUIStore } from '@/stores';
import { whatsappConfig } from '@/config/site.config';
import { formatPrice } from '@/utils';

const SHAPES = [
  { id: 'round', label: 'Classic Round', extra: 0 },
  { id: 'heart', label: 'Luxury Heart', extra: 100 },
  { id: 'square', label: 'Modern Square', extra: 100 },
  { id: '2-tier', label: '2-Tier Grand', extra: 600 },
];

const WEIGHTS = [
  { id: '500g', label: '500g (4–6 Pax)', base: 699 },
  { id: '1kg', label: '1kg (8–12 Pax)', base: 1299 },
  { id: '1.5kg', label: '1.5kg (14–18 Pax)', base: 1899 },
  { id: '2kg', label: '2kg (20–25 Pax)', base: 2499 },
];

const FLAVOURS = [
  { id: 'belgian-truffle', label: 'Belgian Chocolate Truffle', extra: 0 },
  { id: 'red-velvet', label: 'Red Velvet Cream Cheese', extra: 100 },
  { id: 'rasmalai', label: 'Royal Rasmalai Pistachio', extra: 150 },
  { id: 'ferrero', label: 'Ferrero Hazelnut Crunch', extra: 250 },
  { id: 'exotic-fruit', label: 'Fresh Exotic Fruit', extra: 100 },
];

const FROSTINGS = [
  { id: 'whipped', label: 'Silky Whipped Cream', extra: 0 },
  { id: 'ganache', label: 'Dark Chocolate Ganache', extra: 100 },
  { id: 'gold-drip', label: 'Champagne Gold Drip', extra: 150 },
];

export default function CustomizeCakePage() {
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useUIStore((s) => s.addToast);

  const [shape, setShape] = useState(SHAPES[0]);
  const [weight, setWeight] = useState(WEIGHTS[1]);
  const [flavour, setFlavour] = useState(FLAVOURS[0]);
  const [frosting, setFrosting] = useState(FROSTINGS[0]);
  const [isEggless, setIsEggless] = useState(true);
  const [cakeMessage, setCakeMessage] = useState('Happy Birthday');
  const [added, setAdded] = useState(false);

  const totalPrice = useMemo(
    () => weight.base + shape.extra + flavour.extra + frosting.extra,
    [weight, shape, flavour, frosting]
  );

  const customName = `Custom ${shape.label} ${flavour.label} Cake (${isEggless ? 'Eggless' : 'Regular'})`;

  const handleAddCustomToCart = () => {
    addItem({
      productId: `custom-${shape.id}-${flavour.id}-${frosting.id}`,
      variantId: `${weight.id}-${isEggless ? 'eggless' : 'reg'}`,
      name: customName,
      image: '/images/hero-cake.png',
      weight: weight.label.split(' ')[0],
      flavour: `${flavour.label} • ${frosting.label}`,
      price: totalPrice,
      quantity: 1,
      customMessage: cakeMessage.trim() || undefined,
      category: 'cakes',
      slug: 'designer-cake-vadodara',
    });
    setAdded(true);
    addToast({ type: 'success', message: `${customName} added to cart!` });
    setTimeout(() => setAdded(false), 2000);
  };

  const whatsappUrl = `https://wa.me/${whatsappConfig.number}?text=${encodeURIComponent(
    `Hi CakeConnection! Custom Cake Builder Order:\n• Shape: ${shape.label}\n• Weight: ${weight.label}\n• Flavour: ${flavour.label}\n• Frosting: ${frosting.label}\n• Dietary: ${isEggless ? '100% Eggless' : 'Regular'}\n• Message: "${cakeMessage || 'None'}"\n• Estimated Total: ₹${totalPrice}`
  )}`;

  return (
    <div className="min-h-screen bg-[#FFF9FB] py-10 lg:py-14">
      <Container>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B5652] hover:text-[#D81B60] mb-6"
        >
          <ArrowLeft size={16} /> Back to Store
        </Link>

        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2B1B17] text-[#F3D27A] text-xs font-semibold uppercase tracking-widest">
            <Crown size={13} /> Build Your Own Cake
          </span>
          <h1 className="mt-2.5 text-3xl sm:text-4xl font-serif font-bold text-[#2B1B17]">
            Interactive Custom Cake Studio
          </h1>
          <p className="mt-1 text-sm text-[#6B5652]">
            Shape, weight, gourmet filling, frosting aur custom message choose karein — instant live quote ke sath.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Builder Controls */}
          <div className="lg:col-span-7 space-y-6 bg-white p-6 rounded-3xl border border-[#E9D5C3] shadow-sm">
            {/* 1. Shape */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#2B1B17] mb-2.5">1. Choose Shape / Tier</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {SHAPES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setShape(s)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      shape.id === s.id
                        ? 'border-[#D81B60] bg-[#FFF0F5] text-[#AD1457] font-semibold'
                        : 'border-gray-200 hover:border-[#C9A84C] text-[#2B1B17]'
                    }`}
                  >
                    <div className="text-xs font-bold">{s.label}</div>
                    <div className="text-[11px] text-[#6B5652] mt-0.5">{s.extra === 0 ? 'Included' : `+₹${s.extra}`}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Weight */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#2B1B17] mb-2.5">2. Choose Weight</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {WEIGHTS.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWeight(w)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      weight.id === w.id
                        ? 'border-[#D81B60] bg-[#FFF0F5] text-[#AD1457] font-semibold'
                        : 'border-gray-200 hover:border-[#C9A84C] text-[#2B1B17]'
                    }`}
                  >
                    <div className="text-xs font-bold">{w.label}</div>
                    <div className="text-[11px] text-[#6B5652] mt-0.5">{formatPrice(w.base)}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Flavour */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#2B1B17] mb-2.5">3. Gourmet Flavour &amp; Filling</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FLAVOURS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFlavour(f)}
                    className={`p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                      flavour.id === f.id
                        ? 'border-[#D81B60] bg-[#FFF0F5] text-[#AD1457] font-semibold'
                        : 'border-gray-200 hover:border-[#C9A84C] text-[#2B1B17]'
                    }`}
                  >
                    <span className="text-xs font-bold">{f.label}</span>
                    <span className="text-[11px] text-[#6B5652]">{f.extra === 0 ? 'Base' : `+₹${f.extra}`}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Frosting & Dietary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#2B1B17] mb-2">4. Frosting Finish</h2>
                <div className="space-y-2">
                  {FROSTINGS.map((fr) => (
                    <button
                      key={fr.id}
                      type="button"
                      onClick={() => setFrosting(fr)}
                      className={`w-full p-2.5 rounded-xl border flex items-center justify-between text-xs cursor-pointer ${
                        frosting.id === fr.id
                          ? 'border-[#D81B60] bg-[#FFF0F5] text-[#AD1457] font-bold'
                          : 'border-gray-200 text-[#2B1B17]'
                      }`}
                    >
                      <span>{fr.label}</span>
                      <span>{fr.extra === 0 ? 'Included' : `+₹${fr.extra}`}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#2B1B17]">5. Dietary &amp; Piping Message</h2>
                <div className="flex gap-2">
                  {[true, false].map((egg) => (
                    <button
                      key={String(egg)}
                      type="button"
                      onClick={() => setIsEggless(egg)}
                      className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold cursor-pointer ${
                        isEggless === egg
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                          : 'border-gray-200 text-[#6B5652]'
                      }`}
                    >
                      {egg ? '100% Eggless' : 'Regular'}
                    </button>
                  ))}
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#6B5652] flex items-center gap-1 mb-1">
                    <PenLine size={12} /> Message on Cake (Max 30 chars)
                  </label>
                  <input
                    type="text"
                    maxLength={30}
                    value={cakeMessage}
                    onChange={(e) => setCakeMessage(e.target.value)}
                    placeholder="Happy Birthday..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#D81B60]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Summary Card */}
          <div className="lg:col-span-5 bg-[#2B1B17] text-white p-6 sm:p-8 rounded-3xl border border-[#C9A84C]/50 shadow-xl sticky top-28 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-[#F3D27A] font-semibold flex items-center gap-1.5">
                <Sparkles size={14} /> Your Custom Creation
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold">
                {isEggless ? '100% Eggless' : 'Regular'}
              </span>
            </div>

            <div className="rounded-2xl bg-white/10 p-4 border border-white/15 text-center">
              <img
                src="/images/hero-cake.png"
                alt="Custom Cake Preview"
                className="w-36 h-36 mx-auto rounded-full object-cover border-4 border-[#C9A84C]/60"
              />
              <p className="mt-3 text-base font-serif italic text-[#F3D27A]">
                &ldquo;{cakeMessage.trim() || 'Your Celebration Message'}&rdquo;
              </p>
            </div>

            <div className="space-y-2 text-xs text-white/80 border-t border-white/15 pt-4">
              <div className="flex justify-between"><span>Shape:</span><strong className="text-white">{shape.label}</strong></div>
              <div className="flex justify-between"><span>Weight:</span><strong className="text-white">{weight.label}</strong></div>
              <div className="flex justify-between"><span>Flavour:</span><strong className="text-white">{flavour.label}</strong></div>
              <div className="flex justify-between"><span>Frosting:</span><strong className="text-white">{frosting.label}</strong></div>
            </div>

            <div className="flex items-baseline justify-between border-t border-white/15 pt-4">
              <span className="text-sm text-white/75">Total Custom Price</span>
              <span className="text-3xl font-bold text-[#F3D27A]">{formatPrice(totalPrice)}</span>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleAddCustomToCart}
                className="w-full py-3.5 rounded-xl bg-[#D81B60] hover:bg-[#AD1457] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {added ? <Check size={18} /> : <ShoppingBag size={18} />}
                {added ? 'Added to Cart!' : 'Add Custom Cake to Cart'}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle size={17} /> Send Custom Design on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
