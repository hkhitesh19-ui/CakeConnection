'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  MapPin,
  Clock,
  Check,
  Sparkles,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { useCartStore, useUIStore } from '@/stores';
import { useProducts } from '@/hooks/useProducts';
import { CakeCategoryCarousel } from '@/components/home';
import type { Product } from '@/types';

const ThreeCakeCanvas = dynamic(() => import('./ThreeCakeCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-[340px] h-[340px] flex items-center justify-center text-amber-200/80 text-xs uppercase tracking-widest">
      Loading 3D Cake...
    </div>
  ),
});

export type OptionMode = 1 | 2 | 3 | 4 | 5;

interface CakeItemData {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  category: 'Bestsellers' | 'Chocolate Decadence' | 'Fresh Fruits' | 'Celebration Specials';
  description: string;
  price500g: number;
  price1kg: number;
  price2kg: number;
  image: string;
  flavourKey: 'chocolate' | 'pineapple' | 'strawberry' | 'fruit' | 'redvelvet';
}

const STUDIO_CAKES: CakeItemData[] = [
  {
    id: 'real-cake-1',
    slug: 'chocolate-truffle-supreme',
    name: 'Belgian Chocolate Truffle Supreme',
    shortLabel: 'CHOCOLATE TRUFFLE',
    category: 'Chocolate Decadence',
    description: 'Layered soft dark chocolate sponge soaked in light Belgian ganache, finished with silky dark chocolate curls.',
    price500g: 599,
    price1kg: 1099,
    price2kg: 2099,
    image: '/images/hero-cake.png',
    flavourKey: 'chocolate',
  },
  {
    id: 'real-cake-2',
    slug: 'vintage-pineapple-rosette',
    name: 'Vintage Pineapple Rosette',
    shortLabel: 'PINEAPPLE ROSETTE',
    category: 'Bestsellers',
    description: 'Cloud-soft vanilla sponge layered with caramelized pineapple compote, whipped chantilly cream & glazed cherries.',
    price500g: 499,
    price1kg: 949,
    price2kg: 1799,
    image: '/images/butterscotch-cake.png',
    flavourKey: 'pineapple',
  },
  {
    id: 'real-cake-3',
    slug: 'chantilly-strawberry-cream',
    name: 'Chantilly Strawberry Cream',
    shortLabel: 'STRAWBERRY CHANTILLY',
    category: 'Fresh Fruits',
    description: 'Fresh Mahabaleshwar strawberry compote folded into light whipped cream over moist vanilla sponge.',
    price500g: 629,
    price1kg: 1199,
    price2kg: 2199,
    image: '/images/strawberry-cake.png',
    flavourKey: 'strawberry',
  },
  {
    id: 'real-cake-4',
    slug: 'exotic-seasonal-fresh-fruit',
    name: 'Exotic Seasonal Fresh Fruit',
    shortLabel: 'EXOTIC FRESH FRUIT',
    category: 'Fresh Fruits',
    description: 'Topped generously with kiwi, dragonfruit, red grapes, berries and Alphonso mango glaze.',
    price500g: 699,
    price1kg: 1299,
    price2kg: 2399,
    image: '/images/cakes/15-kg-2-step-fresh-fruit-cake.png',
    flavourKey: 'fruit',
  },
  {
    id: 'real-cake-5',
    slug: 'royal-red-velvet-cream-cheese',
    name: 'Royal Red Velvet Cream Cheese',
    shortLabel: 'ROYAL RED VELVET',
    category: 'Celebration Specials',
    description: 'Crimson cocoa sponge layered with tangy Philadelphia-style cream cheese frosting and velvet crumbs.',
    price500g: 749,
    price1kg: 1399,
    price2kg: 2599,
    image: '/images/red-velvet-cake.png',
    flavourKey: 'redvelvet',
  },
  {
    id: 'real-cake-6',
    slug: 'dark-belgian-truffle-praline',
    name: 'Dark Belgian Truffle Praline',
    shortLabel: 'DARK TRUFFLE',
    category: 'Chocolate Decadence',
    description: '70% single-origin dark chocolate ganache with roasted hazelnut praline crunch in every bite.',
    price500g: 799,
    price1kg: 1499,
    price2kg: 2799,
    image: '/images/black-forest-cake.png',
    flavourKey: 'chocolate',
  },
  {
    id: 'real-cake-7',
    slug: 'berry-studio-gateau',
    name: 'Berry Studio Gateau',
    shortLabel: 'BERRY GATEAU',
    category: 'Bestsellers',
    description: 'Mixed forest berry reduction layered with mascarpone mousse and mirror berry glaze.',
    price500g: 729,
    price1kg: 1349,
    price2kg: 2499,
    image: '/images/strawberry-cake.png',
    flavourKey: 'strawberry',
  },
];

const SPOTLIGHT_FLAVOURS = [
  { key: 'chocolate' as const, label: '🍫 Chocolate Truffle', cakeIndex: 0 },
  { key: 'pineapple' as const, label: '🍍 Pineapple Rosette', cakeIndex: 1 },
  { key: 'strawberry' as const, label: '🍓 Strawberry Cream', cakeIndex: 2 },
  { key: 'fruit' as const, label: '🥝 Fresh Fruit', cakeIndex: 3 },
  { key: 'redvelvet' as const, label: '❤️ Royal Red Velvet', cakeIndex: 4 },
];

const LOCALITIES = [
  { name: 'Alkapuri', pin: '390007', eta: '30-45 mins', orders: '4,820+', topCake: 'Belgian Chocolate Truffle' },
  { name: 'Gotri', pin: '390021', eta: '35-50 mins', orders: '3,410+', topCake: 'Royal Red Velvet' },
  { name: 'Manjalpur', pin: '390011', eta: '20-35 mins', orders: '6,150+', topCake: 'Exotic Fresh Fruit' },
  { name: 'Akota', pin: '390020', eta: '30-45 mins', orders: '2,980+', topCake: 'Chantilly Strawberry' },
  { name: 'Fatehgunj', pin: '390002', eta: '35-50 mins', orders: '2,340+', topCake: 'Dark Truffle Praline' },
  { name: 'Karelibaug', pin: '390018', eta: '35-50 mins', orders: '3,120+', topCake: 'Vintage Pineapple Rosette' },
  { name: 'Vasna Road', pin: '390015', eta: '35-50 mins', orders: '1,890+', topCake: 'Berry Studio Gateau' },
  { name: 'Subhanpura', pin: '390023', eta: '40-55 mins', orders: '2,040+', topCake: 'Belgian Chocolate Truffle' },
  { name: 'Sama', pin: '390008', eta: '45-60 mins', orders: '1,670+', topCake: 'Royal Red Velvet' },
  { name: 'Atladra', pin: '390012', eta: '30-45 mins', orders: '1,920+', topCake: 'Vintage Pineapple Rosette' },
  { name: 'Harni', pin: '390022', eta: '45-60 mins', orders: '1,450+', topCake: 'Exotic Fresh Fruit' },
  { name: 'Waghodia Road', pin: '390019', eta: '40-55 mins', orders: '2,210+', topCake: 'Dark Truffle Praline' },
];

const TRIVIA_QUOTES = [
  'Our sponges are whipped using pure cultured dairy aeration — zero eggs, zero artificial improvers, 100% cloud-soft crumb.',
  'We bake directly to order: your cake does not sit on a freezer shelf for days. Every sponge leaves the oven the same day you celebrate.',
  'Our Belgian truffle ganache is tempered fresh in small batches at 31°C so it melts on your tongue without ever feeling heavy.',
  'Established in Vadodara since 2013 under Head Chef Mr. Bipul Singh — over 25,000 celebrations delivered till 12:00 AM midnight.',
];

const ADDONS = [
  { id: 'addon-roses', name: 'Red Rose Bouquet', price: 399, image: '/images/hero-flowers.png', desc: '12 fresh farm-picked red roses wrapped in satin' },
  { id: 'addon-truffle', name: 'Truffle Gift Box', price: 349, image: '/images/combo-gift.png', desc: '9 handcrafted Belgian chocolate truffles' },
  { id: 'addon-candles', name: 'Sparkler Candles & Topper Set', price: 149, image: '/images/birthday-bouquet.png', desc: 'Golden celebration topper + smokeless sparklers' },
  { id: 'addon-card', name: 'Handwritten Golden Foil Card', price: 99, image: '/images/luxury-bouquet.png', desc: 'Personal message penned on textured cotton card' },
];

const OPTION_META: Record<OptionMode, { badge: string; title: string; subtitle: string }> = {
  1: {
    badge: 'Option 1 · Safe Preview + Real DB',
    title: 'Real Database + 3D Editorial',
    subtitle: 'Connected to live /api/products & real Cart/Checkout',
  },
  2: {
    badge: 'Option 2 · Main Homepage Style',
    title: '3D Hero + 4 Admin Subcategories',
    subtitle: 'Includes 2-Hr, Bestseller, Same Day & Next Day live carousels',
  },
  3: {
    badge: 'Option 3 · Exact Studio Clone',
    title: '100% Exact Studio Demo + Real Cart',
    subtitle: 'Exact 7 studio cakes, exact copy & animations + real /checkout',
  },
  4: {
    badge: 'Option 4 · Real Cake Cutouts',
    title: 'Real Catalog Cutout Edition',
    subtitle: 'Live /api/products cake photos framed as studio cutouts',
  },
  5: {
    badge: 'Option 5 · WebGL Three.js 3D',
    title: 'Interactive 360° Three.js 3D Cake',
    subtitle: 'Drag-to-rotate live 3D cake in Spotlight + Flavour/Size morphing',
  },
};

export default function Homepage3DEditorial({
  option,
  theme = 'editorial',
  showOptionSwitcher = true,
}: {
  option: OptionMode;
  theme?: 'editorial' | 'cakeconnection';
  showOptionSwitcher?: boolean;
}) {
  const isCC = theme === 'cakeconnection';
  const T = isCC
    ? {
        pageBg: 'bg-[#FFF9FB] text-[#212121] selection:bg-[#D81B60] selection:text-white',
        topbarBg: 'bg-[#AD1457] text-white',
        topbarAccent: 'text-amber-200',
        headerBg: 'bg-white/95 border-[#D81B60]/15',
        navText: 'text-[#212121]/80 hover:text-[#D81B60]',
        logoTitle: 'text-[#212121]',
        logoSub: 'text-[#D81B60]',
        primaryBtn: 'bg-[#D81B60] text-white hover:bg-[#AD1457]',
        outlineBtn: 'border-[#D81B60]/40 text-[#D81B60] hover:bg-[#D81B60] hover:text-white',
        introStripe: 'repeating-linear-gradient(125deg, #D81B60 0px, #D81B60 28px, #AD1457 28px, #AD1457 56px)',
        introText: 'text-[#D81B60]',
        heroSection: 'bg-[#D81B60] border-b border-[#AD1457]/30',
        heroLeftBg: 'bg-[#D81B60]',
        heroBadge: 'bg-white/15 text-white',
        heroHeading: 'text-white',
        heroCopy: 'text-white/90',
        heroPrimaryCta: 'bg-white text-[#D81B60] hover:bg-[#FFF0F5]',
        heroSecondaryCta: 'border-2 border-white text-white hover:bg-white hover:text-[#D81B60]',
        heroMeta: 'text-white/85',
        heroStripe: 'repeating-linear-gradient(125deg, #FFFFFF 0px, #FFFFFF 22px, #FCE4EC 22px, #FCE4EC 44px)',
        heroFade: 'from-[#D81B60]',
        orbitActiveBorder: 'border-[#D81B60]',
        orbitPrice: 'text-[#D81B60]',
        orbitPlusBg: 'bg-[#D81B60]',
        marqueeBg: 'bg-[#121212] text-[#F06292] border-y border-[#D81B60]/20',
        sectionHeading: 'text-[#212121]',
        sectionMuted: 'text-[#495057]',
        pillActive: 'bg-[#D81B60] text-white shadow-md',
        pillInactive: 'bg-white border border-[#D81B60]/20 text-[#212121] hover:border-[#D81B60]',
        cardBorder: 'border-[#D81B60]/15',
        darkSectionBg: 'bg-[#121212] text-white',
        darkGlow: 'radial-gradient(circle at 50% 50%, rgba(216,27,96,0.28) 0%, transparent 62%)',
        darkKicker: 'text-[#F06292]',
        darkActiveBtn: 'bg-[#D81B60] text-white border-[#D81B60]',
        darkSizeActive: 'bg-[#FFF5F8] text-[#212121] border-[#D81B60]',
        darkPrice: 'text-[#F06292]',
        darkCtaBtn: 'bg-[#D81B60] text-white hover:bg-[#AD1457]',
        addonsBg: 'bg-[#FCE4EC]',
        addonsCardBg: 'bg-white border-[#D81B60]/15',
        triviaBg: 'bg-[#AD1457] text-white',
        triviaKicker: 'text-amber-200',
        footerBg: 'bg-[#121212] text-white/80',
        footerHover: 'hover:text-[#F06292]',
        drawerBg: 'bg-[#FFF9FB]',
      }
    : {
        pageBg: 'bg-[#FAF6EC] text-[#14281D] selection:bg-[#E6B800] selection:text-[#0E3A24]',
        topbarBg: 'bg-[#0A2919] text-[#FAF6EC]',
        topbarAccent: 'text-[#F3C81A]',
        headerBg: 'bg-[#FAF6EC]/95 border-[#0E3A24]/10',
        navText: 'text-[#0E3A24]/80 hover:text-[#0E3A24]',
        logoTitle: 'text-[#0E3A24]',
        logoSub: 'text-[#0E3A24]/60',
        primaryBtn: 'bg-[#0E3A24] text-[#FAF6EC] hover:bg-[#165134]',
        outlineBtn: 'border-[#0E3A24]/30 text-[#0E3A24] hover:bg-[#0E3A24] hover:text-white',
        introStripe: 'repeating-linear-gradient(125deg, #E5B719 0px, #E5B719 28px, #DAA812 28px, #DAA812 56px)',
        introText: 'text-[#0E3A24]',
        heroSection: 'bg-[#E6B800] border-b border-[#0E3A24]/15',
        heroLeftBg: 'bg-[#E6B800]',
        heroBadge: 'bg-[#0E3A24]/10 text-[#0E3A24]',
        heroHeading: 'text-[#0E3A24]',
        heroCopy: 'text-[#0E3A24]/85',
        heroPrimaryCta: 'bg-[#0E3A24] text-[#FAF6EC] hover:bg-[#175738]',
        heroSecondaryCta: 'border-2 border-[#0E3A24] text-[#0E3A24] hover:bg-[#0E3A24] hover:text-[#FAF6EC]',
        heroMeta: 'text-[#0E3A24]/75',
        heroStripe: 'repeating-linear-gradient(125deg, #FFFFFF 0px, #FFFFFF 22px, #F3C81A 22px, #F3C81A 44px)',
        heroFade: 'from-[#E6B800]',
        orbitActiveBorder: 'border-[#0E3A24]',
        orbitPrice: 'text-rose-600',
        orbitPlusBg: 'bg-[#0E3A24]',
        marqueeBg: 'bg-[#0A2919] text-[#F3C81A] border-y border-[#E6B800]/20',
        sectionHeading: 'text-[#0E3A24]',
        sectionMuted: 'text-[#0E3A24]/75',
        pillActive: 'bg-[#0E3A24] text-[#FAF6EC] shadow-md',
        pillInactive: 'bg-white border border-[#0E3A24]/15 text-[#0E3A24] hover:border-[#0E3A24]',
        cardBorder: 'border-[#0E3A24]/10',
        darkSectionBg: 'bg-[#0A2919] text-[#FAF6EC]',
        darkGlow: 'radial-gradient(circle at 50% 50%, rgba(230,184,0,0.22) 0%, transparent 62%)',
        darkKicker: 'text-[#F3C81A]',
        darkActiveBtn: 'bg-[#E6B800] text-[#0A2919] border-[#E6B800]',
        darkSizeActive: 'bg-[#FAF6EC] text-[#0A2919] border-[#E6B800]',
        darkPrice: 'text-[#F3C81A]',
        darkCtaBtn: 'bg-[#E6B800] text-[#0A2919] hover:bg-[#f5cb22]',
        addonsBg: 'bg-[#E6B800]',
        addonsCardBg: 'bg-[#FAF6EC] border-[#0E3A24]/15',
        triviaBg: 'bg-[#0A2919] text-[#FAF6EC]',
        triviaKicker: 'text-[#F3C81A]',
        footerBg: 'bg-[#071D12] text-[#FAF6EC]/80',
        footerHover: 'hover:text-[#F3C81A]',
        drawerBg: 'bg-[#FAF6EC]',
      };
  const { products: apiCakes } = useProducts('cakes');
  const cartItems = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const addToast = useUIStore((s) => s.addToast);

  const [introState, setIntroState] = useState<'active' | 'splitting' | 'done'>('active');
  const [introStep, setIntroStep] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);

  // Orbit animation state
  const [orbitTime, setOrbitTime] = useState(0);
  const [hoveredOrbitIdx, setHoveredOrbitIdx] = useState<number>(2);
  const [isOrbitPaused, setIsOrbitPaused] = useState(false);

  // Specials filter & weight toggles
  const [activeSpecialCat, setActiveSpecialCat] = useState<string>('All Cakes');
  const [cardWeights, setCardWeights] = useState<Record<string, '500g' | '1kg'>>({});

  // Spotlight state
  const [spotFlavourIdx, setSpotFlavourIdx] = useState(0);
  const [spotSize, setSpotSize] = useState<'500g' | '1kg' | '2kg'>('1kg');

  // Map, Trivia, Forms
  const [activeLocalityIdx, setActiveLocalityIdx] = useState(0);
  const [triviaIdx, setTriviaIdx] = useState(0);
  const [customSent, setCustomSent] = useState(false);
  const [clubPhone, setClubPhone] = useState('');
  const [clubJoined, setClubJoined] = useState(false);

  // Build cake list: Options 1, 2, 4 pull real cakes from /api/products when available
  const displayCakes: CakeItemData[] = useMemo(() => {
    if (option === 3 || !apiCakes || apiCakes.length === 0) {
      return STUDIO_CAKES;
    }
    const realSlice = apiCakes.filter((p: Product) => p.isAvailable).slice(0, 7);
    if (realSlice.length < 5) return STUDIO_CAKES;

    const categories: CakeItemData['category'][] = [
      'Chocolate Decadence',
      'Bestsellers',
      'Fresh Fruits',
      'Fresh Fruits',
      'Celebration Specials',
      'Chocolate Decadence',
      'Bestsellers',
    ];
    const flavours: CakeItemData['flavourKey'][] = [
      'chocolate',
      'pineapple',
      'strawberry',
      'fruit',
      'redvelvet',
      'chocolate',
      'strawberry',
    ];

    return realSlice.map((p: Product, idx: number) => {
      const v500 = p.variants?.find((v) => v.weight.toLowerCase().includes('500'));
      const v1kg = p.variants?.find((v) => v.weight.toLowerCase().includes('1kg') && !v.weight.includes('1.5'));
      const v15kg = p.variants?.find((v) => v.weight.toLowerCase().includes('1.5'));
      const v2kg = p.variants?.find((v) => v.weight.toLowerCase().includes('2kg'));
      const baseFallback = v15kg?.price || p.variants?.[0]?.price || 599;
      const p500 = v500?.price || Math.round(baseFallback * 0.55);
      const p1000 = Math.max(p500 + 100, v1kg?.price || Math.round(baseFallback * 0.95));
      const p2000 = Math.max(p1000 + 200, v2kg?.price || Math.round(p1000 * 1.75));

      const lowerName = `${p.name} ${p.flavour || ''}`.toLowerCase();
      const inferredCategory: CakeItemData['category'] =
        /choco|truffle|black\s*forest|oreo|kitkat|ferrero/i.test(lowerName)
          ? 'Chocolate Decadence'
          : /fruit|pineapple|strawberry|mango|blueberry|berry/i.test(lowerName)
          ? 'Fresh Fruits'
          : p.isBestseller
          ? 'Bestsellers'
          : 'Celebration Specials';

      // Option 4 explicitly uses real catalog images in studio cutout frames;
      // Option 1/2 use real product data with clean studio images or real images
      const imgUrl =
        option === 4 || option === 1 || option === 2
          ? p.images?.[0]?.url || STUDIO_CAKES[idx % STUDIO_CAKES.length].image
          : STUDIO_CAKES[idx % STUDIO_CAKES.length].image;

      return {
        id: p.id,
        slug: p.slug,
        name: p.name,
        shortLabel: p.name.slice(0, 20).toUpperCase(),
        category: inferredCategory,
        description: p.shortDescription || p.description?.slice(0, 110) || STUDIO_CAKES[idx % STUDIO_CAKES.length].description,
        price500g: Math.round(p500),
        price1kg: Math.round(p1000),
        price2kg: Math.round(p2000),
        image: imgUrl,
        flavourKey: flavours[idx % flavours.length],
      };
    });
  }, [apiCakes, option]);

  // Intro sequence timer
  useEffect(() => {
    if (introState !== 'active') return;
    const stepTimer = setInterval(() => {
      setIntroStep((prev) => (prev < 8 ? prev + 1 : prev));
    }, 130);

    const autoSplit = setTimeout(() => {
      setIntroState('splitting');
      setTimeout(() => setIntroState('done'), 700);
    }, 1800);

    return () => {
      clearInterval(stepTimer);
      clearTimeout(autoSplit);
    };
  }, [introState]);

  const replayIntro = () => {
    setIntroStep(0);
    setIntroState('active');
  };

  // Continuous Hero Orbital Animation (requestAnimationFrame)
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!isOrbitPaused) {
        setOrbitTime((prev) => prev + dt * 0.38);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isOrbitPaused]);

  const handleAddToCart = (cake: CakeItemData, weight: '500g' | '1kg' | '2kg' = '500g') => {
    const price = weight === '2kg' ? cake.price2kg : weight === '1kg' ? cake.price1kg : cake.price500g;
    addItem({
      productId: cake.id,
      variantId: `${cake.id}-${weight}`,
      name: cake.name,
      image: cake.image,
      weight,
      price,
      quantity: 1,
    });
    addToast({ type: 'success', message: `Added ${cake.name} (${weight}) to cart!` });
    setCartOpen(true);
  };

  const totalCartItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const filteredSpecials = useMemo(() => {
    if (activeSpecialCat === 'All Cakes') return displayCakes.slice(0, 6);
    return displayCakes.filter((c) => c.category === activeSpecialCat);
  }, [displayCakes, activeSpecialCat]);

  const activeSpotFlavour = SPOTLIGHT_FLAVOURS[spotFlavourIdx];
  const spotCake = displayCakes[activeSpotFlavour.cakeIndex % displayCakes.length] || STUDIO_CAKES[0];
  const spotPrice = spotSize === '500g' ? spotCake.price500g : spotSize === '1kg' ? spotCake.price1kg : spotCake.price2kg;
  const spotScale = spotSize === '500g' ? 0.84 : spotSize === '1kg' ? 1.04 : 1.24;
  const activeLocality = LOCALITIES[activeLocalityIdx];

  const isCutoutFrame = option === 4;

  return (
    <div
      className={`min-h-screen ${T.pageBg}`}
      style={
        {
          '--font-cormorant': "'Cormorant Garamond', Georgia, serif",
          '--font-jost': "'Jost', system-ui, sans-serif",
          fontFamily: 'var(--font-jost), sans-serif',
        } as React.CSSProperties
      }
    >
      <style jsx global>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Jost:wght@300;400;500;600;700&display=swap');`}</style>
      {/* ─── FLOATING LOCALHOST OPTION SWITCHER BAR ─── */}
      {showOptionSwitcher && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[90] flex items-center gap-1.5 rounded-full bg-[#0A2919]/95 border border-[#E6B800]/50 px-3 py-1.5 shadow-2xl backdrop-blur-md text-white max-w-[96vw] overflow-x-auto">
          <Link
            href="/homepage-3d"
            className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/10 hover:bg-white/20 whitespace-nowrap transition-colors"
          >
            Hub
          </Link>
          {([1, 2, 3, 4, 5] as OptionMode[]).map((num) => (
            <Link
              key={num}
              href={`/homepage-3d/option-${num}`}
              className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all ${
                option === num
                  ? 'bg-[#E6B800] text-[#0A2919] shadow-sm'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Option {num}
            </Link>
          ))}
          <button
            onClick={replayIntro}
            className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30 whitespace-nowrap cursor-pointer"
            title="Replay 3D Radial Intro"
          >
            <RotateCcw className="w-3 h-3" /> Intro
          </button>
        </div>
      )}

      {/* ─── 1. SPLIT-CURTAIN RADIAL WHEEL INTRO OVERLAY ─── */}
      {introState !== 'done' && (
        <div className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden">
          {/* Left Door */}
          <div
            className={`absolute inset-y-0 left-0 w-1/2 transition-transform duration-700 ease-in-out border-r border-black/10 shadow-2xl ${
              introState === 'splitting' ? '-translate-x-full' : 'translate-x-0'
            }`}
            style={{ background: T.introStripe }}
          />
          {/* Right Door */}
          <div
            className={`absolute inset-y-0 right-0 w-1/2 transition-transform duration-700 ease-in-out border-l border-black/10 shadow-2xl ${
              introState === 'splitting' ? 'translate-x-full' : 'translate-x-0'
            }`}
            style={{ background: T.introStripe }}
          />

          {/* Skip Intro Button */}
          <button
            onClick={() => {
              setIntroState('splitting');
              setTimeout(() => setIntroState('done'), 650);
            }}
            className={`absolute top-6 right-6 z-30 rounded-full ${isCC ? 'bg-[#FFF9FB]' : 'bg-[#FAF6EC]'} px-5 py-2 text-xs font-bold uppercase tracking-wider ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'} shadow-lg hover:scale-105 transition-all cursor-pointer ${
              introState === 'splitting' ? 'opacity-0' : 'opacity-100'
            }`}
          >
            Skip Intro →
          </button>

          {/* Radial Wheel Container */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
              introState === 'splitting' ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
            }`}
          >
            <div className="relative w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] flex items-center justify-center">
              {/* Concentric Guide Rings */}
              <div className={`absolute inset-0 rounded-full border border-dashed ${isCC ? 'border-[#D81B60]/25' : 'border-[#0E3A24]/20'}`} />
              <div className="absolute inset-8 rounded-full border border-[#0E3A24]/25" />
              <div className={`absolute inset-20 rounded-full border border-dashed ${isCC ? 'border-[#D81B60]/20' : 'border-[#0E3A24]/15'}`} />

              {/* 7 Clockwise Pop-in Cakes */}
              {displayCakes.slice(0, 7).map((cake, idx) => {
                const angle = (idx / 7) * Math.PI * 2 - Math.PI / 2;
                const radiusPct = 43;
                const x = 50 + Math.cos(angle) * radiusPct;
                const y = 50 + Math.sin(angle) * radiusPct;
                const visible = introStep > idx;
                return (
                  <div
                    key={cake.id}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-500 ${
                      visible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                    }`}
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <div
                      className={`w-16 h-16 sm:w-20 sm:h-20 overflow-hidden shadow-xl ${
                        isCutoutFrame ? 'rounded-full ring-2 ring-white bg-white p-1' : 'rounded-full ring-2 ring-white/80 bg-white'
                      }`}
                    >
                      <img src={cake.image} alt={cake.name} className="w-full h-full object-cover rounded-full" />
                    </div>
                    <span className={`mt-1.5 text-[9px] font-bold tracking-[0.14em] ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'} ${isCC ? 'bg-white/90' : 'bg-[#FAF6EC]/85'} px-2 py-0.5 rounded-full whitespace-nowrap`}>
                      {cake.shortLabel}
                    </span>
                  </div>
                );
              })}

              {/* Center Frosted Brand Card */}
              <div
                className={`relative z-20 rounded-3xl ${isCC ? 'bg-white/95' : 'bg-[#FAF6EC]/95'} px-7 py-5 text-center shadow-2xl border ${isCC ? 'border-[#D81B60]/15' : 'border-[#0E3A24]/10'} backdrop-blur-md transition-all duration-500 ${
                  introStep >= 7 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
              >
                <img src="/logo.png" alt="Cake Connection" className="h-9 w-auto mx-auto mb-2 object-contain" />
                <p className={`text-[9px] font-bold tracking-[0.22em] ${isCC ? 'text-[#495057]' : 'text-[#0E3A24]/70'} uppercase`}>
                  100% Pure Eggless Bakery
                </p>
                <h2
                  className={`text-2xl sm:text-3xl font-semibold ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'} mt-0.5`}
                  style={{ fontFamily: 'var(--font-cormorant), serif' }}
                >
                  Cake Connection
                </h2>
                <p className={`text-[9px] font-semibold tracking-[0.18em] ${isCC ? 'text-[#D81B60]' : 'text-[#0E3A24]/60'} uppercase mt-1`}>
                  Handcrafted in Vadodara · {OPTION_META[option].badge}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── 2. ANNOUNCEMENT TOPBAR ─── */}
      <div className={`${T.topbarBg} text-[10px] sm:text-[11px] tracking-[0.14em] uppercase py-2 px-4 flex flex-wrap items-center justify-between gap-2`}>
        <div className="flex items-center gap-2 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>LIVE BAKING AT VADODARA STORE · 100% PURE EGGLESS BAKERY · 2-HR EXPRESS DISPATCH</span>
        </div>
        <div className={`flex items-center gap-3 ${T.topbarAccent} font-semibold`}>
          <span>FREE DELIVERY ABOVE ₹499</span>
          <span className="text-white/40">|</span>
          <a href="tel:+917203824012" className="hover:underline">
            CALL: +91 72038 24012
          </a>
        </div>
      </div>

      {/* ─── 3. STICKY EDITORIAL HEADER ─── */}
      <header className={`sticky top-0 z-50 ${T.headerBg} backdrop-blur-md border-b`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <nav className={`hidden lg:flex items-center gap-5 text-xs font-semibold uppercase tracking-[0.1em] ${T.navText}`}>
            <a href="#menu" className="transition-colors">Cakes Menu</a>
            <a href="#specials" className="transition-colors">Today&apos;s Specials</a>
            <a href="#spotlight" className="transition-colors">3D Spotlight</a>
            <a href="#map" className="transition-colors">Vadodara Map</a>
            <a href="#why" className="transition-colors">How It&apos;s Baked</a>
            <a href="#banquet" className="transition-colors">Custom Cakes</a>
          </nav>

          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <img src="/logo.png" alt="Cake Connection" className="h-9 w-auto object-contain" />
            <div className="hidden sm:block text-left">
              <div className={`text-sm font-bold leading-none ${T.logoTitle}`} style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                Cake Connection
              </div>
              <div className={`text-[9px] uppercase tracking-[0.15em] ${T.logoSub}`}>
                {isCC ? 'Live Eggless Cake Shop · Vadodara' : OPTION_META[option].badge}
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setCartOpen(true)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${T.primaryBtn}`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Cart ({totalCartItems})</span>
            </button>
            <a
              href="https://wa.me/917203824012?text=Hi%20Cake%20Connection!%20I%20want%20to%20order%20a%20fresh%20cake."
              target="_blank"
              rel="noreferrer"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${T.outlineBtn}`}
            >
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* ─── 4. HERO SECTION (ORBITING 3D CAKES) ─── */}
      <section id="top" className={`relative overflow-hidden ${T.heroSection}`}>
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[540px] lg:min-h-[600px]">
          {/* Left Editorial Copy */}
          <div className={`lg:col-span-5 px-6 sm:px-12 py-12 lg:py-16 flex flex-col justify-center relative z-10 ${T.heroLeftBg}`}>
            <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] w-fit mb-5 ${T.heroBadge}`}>
              <Sparkles className="w-3 h-3" />
              <span>100% Eggless Bakery · Handcrafted in Vadodara</span>
            </div>

            <h1
              className={`text-5xl sm:text-6xl lg:text-[68px] leading-[0.98] font-medium ${T.heroHeading}`}
              style={{ fontFamily: 'var(--font-cormorant), serif' }}
            >
              Every celebration,
              <br />
              from its <em className="italic font-semibold">own oven.</em>
            </h1>

            <p className={`mt-5 text-sm sm:text-base max-w-md leading-relaxed ${T.heroCopy}`}>
              Fresh eggless celebration cakes whipped every morning with pure cultured cream, Belgian dark couverture, and seasonal fruits. Delivered chilled in 2 hours across Vadodara.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#specials"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-lg transition-all ${T.heroPrimaryCta}`}
              >
                <span>See the cakes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setCartOpen(true)}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${T.heroSecondaryCta}`}
              >
                View Cart ({totalCartItems})
              </button>
            </div>

            <div className={`mt-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider ${T.heroMeta}`}>
              <span>● Order and pay online</span>
              <span>·</span>
              <span>Same-day Vadodara delivery</span>
            </div>
          </div>

          {/* Right Diagonal-Striped Orbital 3D Stage */}
          <div
            className="lg:col-span-7 relative min-h-[380px] sm:min-h-[460px] lg:min-h-full overflow-hidden"
            style={{ background: T.heroStripe }}
            onMouseEnter={() => setIsOrbitPaused(true)}
            onMouseLeave={() => setIsOrbitPaused(false)}
          >
            {/* Subtle radial vignette */}
            <div className={`absolute inset-0 bg-gradient-to-r ${T.heroFade} via-transparent to-transparent w-20 pointer-events-none`} />

            {/* Orbiting Cakes */}
            {displayCakes.slice(0, 7).map((cake, idx) => {
              const angle = orbitTime + (idx / 7) * Math.PI * 2;
              // Elliptical 3D perspective orbit (clamped so tooltips never clip edges)
              const xPct = 50 + Math.cos(angle) * 28;
              const yPct = 50 + Math.sin(angle) * 26;
              const depth = (Math.sin(angle) + 1) / 2; // 0 (back) -> 1 (front)
              const scale = 0.78 + depth * 0.45;
              const zIndex = Math.round(10 + depth * 60);
              const isHovered = hoveredOrbitIdx === idx;

              return (
                <button
                  key={cake.id}
                  type="button"
                  onMouseEnter={() => setHoveredOrbitIdx(idx)}
                  onClick={() => handleAddToCart(cake, '500g')}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none transition-shadow"
                  style={{
                    left: `${xPct}%`,
                    top: `${yPct}%`,
                    zIndex: isHovered ? 80 : zIndex,
                    transform: `translate(-50%, -50%) scale(${isHovered ? scale * 1.12 : scale})`,
                  }}
                >
                  <div
                    className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shadow-2xl border-4 ${
                      isHovered ? T.orbitActiveBorder : 'border-white'
                    } bg-white`}
                  >
                    <img src={cake.image} alt={cake.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Floating Price Pill Tooltip */}
                  {isHovered && (
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#212121] shadow-xl border border-black/10 flex items-center gap-1.5 animate-fade-in">
                      <span>{cake.name}</span>
                      <span className={T.orbitPrice}>₹{cake.price500g}</span>
                      <span className={`inline-flex items-center justify-center w-4 h-4 rounded-full ${T.orbitPlusBg} text-white text-[10px]`}>
                        +
                      </span>
                    </div>
                  )}
                </button>
              );
            })}

            {/* Instruction pill */}
            <div className="absolute bottom-4 right-4 z-30 rounded-full bg-[#0A2919]/85 text-[#FAF6EC] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-widest backdrop-blur-xs">
              Hover to Inspect · Click Cake to Add
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. MARQUEE TICKER ─── */}
      <div className={`${T.marqueeBg} py-3 overflow-hidden`}>
        <div className="flex whitespace-nowrap gap-8 text-xs font-bold uppercase tracking-[0.2em] animate-pulse">
          <span>✦ BELGIAN CHOCOLATE TRUFFLE</span>
          <span>✦ 100% PURE EGGLESS</span>
          <span>✦ 2-HOUR EXPRESS VADODARA</span>
          <span>✦ ROYAL RED VELVET</span>
          <span>✦ VINTAGE PINEAPPLE ROSETTE</span>
          <span>✦ CHANTILLY STRAWBERRY CREAM</span>
          <span>✦ MIDNIGHT DELIVERY TILL 12 AM</span>
        </div>
      </div>

      {/* ─── 6. TODAY'S SPECIALS (FILTER PILLS + WEIGHT TOGGLES) ─── */}
      <section id="specials" className="py-16 px-4 sm:px-8 max-w-[1440px] mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${isCC ? 'text-[#D81B60]' : 'text-[#0E3A24]/60'}`}>
            Today&apos;s Specials
          </p>
          <h2
            className={`text-4xl sm:text-5xl font-medium ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'} mt-2`}
            style={{ fontFamily: 'var(--font-cormorant), serif' }}
          >
            Fresh from the oven, <em className="italic">today.</em>
          </h2>
          <p className={`text-sm ${isCC ? 'text-[#495057]' : 'text-[#0E3A24]/75'} mt-2`}>
            Handcrafted daily in our Vadodara kitchen. Select your weight, add to cart, and enjoy same-day delivery.
          </p>

          {/* Interactive Category Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {['All Cakes', 'Bestsellers', 'Chocolate Decadence', 'Fresh Fruits', 'Celebration Specials'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveSpecialCat(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeSpecialCat === cat ? T.pillActive : T.pillInactive
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSpecials.map((cake) => {
            const w = cardWeights[cake.id] || '500g';
            const activePrice = w === '1kg' ? cake.price1kg : cake.price500g;

            return (
              <div
                key={cake.id}
                className={`group bg-white rounded-3xl p-5 border ${isCC ? 'border-[#D81B60]/15' : 'border-[#0E3A24]/10'} shadow-xs hover:shadow-xl transition-all flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${isCC ? 'bg-[#FFF0F5] text-[#212121]' : 'bg-[#FAF6EC] text-[#0E3A24]'} px-2.5 py-1 rounded-full`}>
                      {cake.category}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                      100% VEG
                    </span>
                  </div>

                  <div className={`relative h-52 rounded-2xl overflow-hidden ${isCC ? 'bg-[#FFF9FB]' : 'bg-[#FAF6EC]'} flex items-center justify-center`}>
                    <img
                      src={cake.image}
                      alt={cake.name}
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                        isCutoutFrame ? 'p-3 rounded-full object-contain' : ''
                      }`}
                    />
                  </div>

                  <h3
                    className={`text-2xl font-semibold ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'} mt-4 leading-snug`}
                    style={{ fontFamily: 'var(--font-cormorant), serif' }}
                  >
                    {cake.name}
                  </h3>
                  <p className={`text-xs ${isCC ? 'text-[#495057]' : 'text-[#0E3A24]/70'} mt-1 line-clamp-2`}>{cake.description}</p>
                </div>

                <div className={`mt-4 pt-4 border-t ${isCC ? 'border-[#D81B60]/15' : 'border-[#0E3A24]/10'} flex items-center justify-between gap-2`}>
                  <div className="flex items-center gap-1.5">
                    {(['500g', '1kg'] as const).map((wt) => (
                      <button
                        key={wt}
                        onClick={() => setCardWeights((prev) => ({ ...prev, [cake.id]: wt }))}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                          w === wt
                            ? isCC ? 'bg-[#D81B60] text-white' : 'bg-[#0E3A24] text-white'
                            : isCC ? 'bg-[#FFF0F5] text-[#212121] hover:bg-[#D81B60]/15' : 'bg-[#FAF6EC] text-[#0E3A24] hover:bg-[#E6B800]/30'
                        }`}
                      >
                        {wt}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-lg font-extrabold ${T.sectionHeading}`}>₹{activePrice}</span>
                    <button
                      onClick={() => handleAddToCart(cake, w)}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider cursor-pointer ${T.primaryBtn}`}
                    >
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── OPTION 2 BONUS: 4 ADMIN-CONTROLLED SUBCATEGORY CAROUSELS ─── */}
      {option === 2 && (
        <div className={`bg-white border-y ${isCC ? 'border-[#D81B60]/15' : 'border-[#0E3A24]/10'} py-4`}>
          <div className="max-w-7xl mx-auto px-4 pt-6 text-center">
            <span className="inline-block rounded-full bg-[#0E3A24] text-[#F3C81A] px-4 py-1 text-[10px] font-bold uppercase tracking-widest">
              Option 2 Live Integration · Admin Controlled Subcategories
            </span>
          </div>
          <CakeCategoryCarousel
            title="2 Hours Superfast Delivery"
            subtitle="Fresh live cakes baked & delivered in 2 hours across Vadodara"
            category="cakes"
            filterType="2hr"
            icon="⚡"
            viewAllLink="/cakes?delivery=2hr"
          />
          <CakeCategoryCarousel
            title="Best Seller Cakes"
            subtitle="Vadodara's most loved & highly rated celebration cakes"
            category="cakes"
            filterType="bestseller"
            icon="⭐"
            viewAllLink="/cakes?bestseller=true"
          />
          <CakeCategoryCarousel
            title="Same Day Delivery"
            subtitle="Handcrafted fresh today with doorstep delivery across Vadodara"
            category="cakes"
            filterType="same-day"
            icon="🚚"
            viewAllLink="/cakes?delivery=same-day"
          />
          <CakeCategoryCarousel
            title="Next Day Delivery"
            subtitle="Designer & multi-tier celebration cakes prepared fresh for tomorrow"
            category="cakes"
            filterType="next-day"
            icon="📅"
            viewAllLink="/cakes?delivery=next-day"
          />
        </div>
      )}

      {/* ─── 7. DARK INTERACTIVE 3D SPOTLIGHT SHOWCASE ─── */}
      <section id="spotlight" className={`relative ${T.darkSectionBg} py-16 lg:py-24 px-4 sm:px-8 overflow-hidden`}>
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{ background: T.darkGlow }}
        />

        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* Left: Title, Flavour Pills, Price & CTAs */}
          <div className="lg:col-span-4 space-y-5">
            <p className={`text-[11px] font-bold uppercase tracking-[0.22em] ${T.darkKicker}`}>
              This Week&apos;s Spotlight {option === 5 ? '· Real-Time WebGL 3D' : ''}
            </p>
            <h2
              className="text-4xl sm:text-5xl font-medium leading-tight text-white"
              style={{ fontFamily: 'var(--font-cormorant), serif' }}
            >
              {spotCake.name}
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">{spotCake.description}</p>

            {/* 5 Interactive Flavour Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {SPOTLIGHT_FLAVOURS.map((fl, idx) => (
                <button
                  key={fl.key}
                  onClick={() => setSpotFlavourIdx(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    spotFlavourIdx === idx
                      ? `${T.darkActiveBtn} shadow-md`
                      : 'bg-white/5 text-white/80 border-white/15 hover:bg-white/15'
                  }`}
                >
                  {fl.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <span className={`text-3xl font-extrabold ${T.darkPrice}`}>₹{spotPrice.toLocaleString('en-IN')}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full">
                100% VEG · EGGLESS
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white/90 px-2.5 py-1 rounded-full">
                {spotSize.toUpperCase()}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => handleAddToCart(spotCake, spotSize)}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-lg cursor-pointer ${T.darkCtaBtn}`}
              >
                <span>Order This Cake</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href={`https://wa.me/917203824012?text=${encodeURIComponent(`Hi! I want to enquire about ${spotCake.name} (${spotSize}).`)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          {/* Center: Pedestal Stage (or 360° WebGL Three.js 3D Cake in Option 5!) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center min-h-[340px]">
            {option === 5 ? (
              <ThreeCakeCanvas flavourKey={activeSpotFlavour.key} sizeKey={spotSize} />
            ) : (
              <div className="relative flex flex-col items-center justify-center">
                <div
                  className="transition-transform duration-500 ease-out"
                  style={{ transform: `scale(${spotScale})` }}
                >
                  <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-[#E6B800]/60 shadow-[0_25px_60px_rgba(0,0,0,0.65)] bg-white p-1">
                    <img src={spotCake.image} alt={spotCake.name} className="w-full h-full object-cover rounded-full" />
                  </div>
                </div>
                <div className="mt-6 w-48 h-4 rounded-full bg-black/50 blur-md" />
                <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F3C81A]/80">
                  {spotSize === '500g'
                    ? '500G · INTIMATE · SERVES 4-6'
                    : spotSize === '1kg'
                    ? '1KG · CELEBRATION · SERVES 8-12'
                    : '2KG · GRAND PARTY · SERVES 14-18'}
                </span>
              </div>
            )}
          </div>

          {/* Right: 3 Interactive Size Cards */}
          <div className="lg:col-span-3 space-y-3 relative z-20">
            {(
              [
                { key: '500g' as const, title: 'Small · 500g', sub: 'Serves 4–6 guests', icons: '🎂', price: spotCake.price500g },
                { key: '1kg' as const, title: 'Medium · 1kg', sub: 'Serves 8–12 guests', icons: '🎂🎂', price: spotCake.price1kg },
                { key: '2kg' as const, title: 'Very Large · 2kg', sub: 'Grand party · 14–18', icons: '🎂🎂🎂', price: spotCake.price2kg },
              ] as const
            ).map((sz) => (
              <button
                key={sz.key}
                onClick={() => setSpotSize(sz.key)}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  spotSize === sz.key
                    ? `${T.darkSizeActive} shadow-xl scale-[1.02]`
                    : 'bg-white/5 text-white border-white/15 hover:bg-white/10'
                }`}
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider">{sz.title}</div>
                  <div className={`text-[11px] mt-0.5 ${spotSize === sz.key ? 'text-[#0A2919]/70' : 'text-white/60'}`}>
                    {sz.sub}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm">{sz.icons}</div>
                  <div className="text-sm font-extrabold">₹{sz.price.toLocaleString('en-IN')}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 8. CAKES MENU SECTION (#menu) ─── */}
      <section id="menu" className="py-16 px-4 sm:px-8 max-w-[1440px] mx-auto">
        <div className={`flex flex-wrap items-end justify-between gap-4 border-b ${isCC ? 'border-[#D81B60]/20' : 'border-[#0E3A24]/15'} pb-4 mb-8`}>
          <div>
            <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${isCC ? 'text-[#D81B60]' : 'text-[#0E3A24]/60'}`}>Full Studio Menu</p>
            <h2 className={`text-4xl font-medium ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'}`} style={{ fontFamily: 'var(--font-cormorant), serif' }}>
              Celebration &amp; Birthday <em className="italic">Classics</em>
            </h2>
          </div>
          <Link href="/cakes" className={`text-xs font-bold uppercase tracking-wider ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'} hover:underline`}>
            Explore All 114+ Cakes →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayCakes.slice(0, 4).map((cake) => (
            <div key={`menu-${cake.id}`} className={`bg-white rounded-2xl p-4 border ${isCC ? 'border-[#D81B60]/15' : 'border-[#0E3A24]/10'} flex flex-col justify-between`}>
              <div>
                <div className={`h-44 rounded-xl overflow-hidden ${isCC ? 'bg-[#FFF9FB]' : 'bg-[#FAF6EC]'}`}>
                  <img src={cake.image} alt={cake.name} className="w-full h-full object-cover" />
                </div>
                <h3 className={`text-xl font-semibold ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'} mt-3`} style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                  {cake.name}
                </h3>
                <p className={`text-xs ${isCC ? 'text-[#495057]' : 'text-[#0E3A24]/65'} mt-1 line-clamp-2`}>{cake.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className={`font-extrabold ${T.sectionHeading}`}>₹{cake.price500g}</span>
                <button
                  onClick={() => handleAddToCart(cake, '500g')}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider cursor-pointer ${T.primaryBtn}`}
                >
                  + Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 9. INTERACTIVE VADODARA DELIVERY MAP (#map) ─── */}
      <section id="map" className={`${T.darkSectionBg} py-16 px-4 sm:px-8`}>
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${T.darkKicker}`}>Vadodara Express Network</p>
            <h2 className="text-4xl sm:text-5xl font-medium mt-2" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
              A map of Vadodara, <em className="italic">made of sweet moments.</em>
            </h2>

            <div className="mt-6 rounded-3xl bg-white/10 border border-white/15 p-6 backdrop-blur-xs">
              <div className="flex items-center justify-between">
                <span className={`text-xl font-bold ${T.darkKicker}`}>{activeLocality.name}</span>
                <span className="text-xs font-mono bg-white/10 px-2.5 py-1 rounded-full">PIN {activeLocality.pin}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="bg-black/20 rounded-xl p-3">
                  <div className="text-white/60">Dispatch ETA</div>
                  <div className="font-bold text-emerald-300 mt-0.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {activeLocality.eta}
                  </div>
                </div>
                <div className="bg-black/20 rounded-xl p-3">
                  <div className="text-white/60">Deliveries</div>
                  <div className="font-bold text-white mt-0.5">{activeLocality.orders}</div>
                </div>
              </div>
              <div className="mt-3 text-xs text-white/80">
                Most Loved: <strong className={T.darkKicker}>{activeLocality.topCake}</strong>
              </div>
              <Link
                href={`/cakes/vadodara/${activeLocality.name.toLowerCase().replace(/\s+/g, '-')}`}
                className={`mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider ${T.darkCtaBtn}`}
              >
                Order for {activeLocality.name} →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {LOCALITIES.map((loc, idx) => (
                <button
                  key={loc.name}
                  onClick={() => setActiveLocalityIdx(idx)}
                  className={`p-3 rounded-2xl text-left transition-all cursor-pointer border ${
                    activeLocalityIdx === idx
                      ? `${T.darkActiveBtn} font-bold shadow-lg`
                      : 'bg-white/5 text-white/85 border-white/10 hover:bg-white/15'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{loc.name}</span>
                  </div>
                  <div className={`text-[10px] mt-1 ${activeLocalityIdx === idx ? (isCC ? 'text-white/90' : 'text-[#0A2919]/75') : 'text-white/50'}`}>
                    {loc.eta}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 10. HOW IT'S BAKED (#why) ─── */}
      <section id="why" className="py-16 px-4 sm:px-8 max-w-[1380px] mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${isCC ? 'text-[#D81B60]' : 'text-[#0E3A24]/60'}`}>Live Kitchen Process</p>
          <h2 className={`text-4xl font-medium ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'} mt-1`} style={{ fontFamily: 'var(--font-cormorant), serif' }}>
            From the mixing bowl <em className="italic">to your doorstep.</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { step: 'STEP 01 · 6:00 AM', title: '100% Pure Veg Ingredients', desc: 'Zero eggs, zero gelatine, pure dairy cream & Belgian couverture.' },
            { step: 'STEP 02 · WHIPPED', title: 'Air-Light Sponge', desc: 'Small-batch cultured aeration for a soft melt-in-mouth crumb.' },
            { step: 'STEP 03 · FILLED', title: 'Real Fruit Compotes', desc: 'Fresh Alphonso mango, Mahabaleshwar strawberry & roasted nuts.' },
            { step: 'STEP 04 · FROSTED', title: 'Chef Bipul Singh Finish', desc: 'Hand-piped rosettes, mirror glazes & custom celebration lettering.' },
            { step: 'STEP 05 · CHILLED', title: 'Cold-Chain Sealed', desc: 'Stabilized at 4°C before dispatch so every swirl arrives crisp.' },
            { step: 'STEP 06 · ARRIVAL', title: '2-Hr Express Delivery', desc: 'Dedicated Vadodara riders delivering safely till 12:00 AM midnight.' },
          ].map((item) => (
            <div key={item.step} className="bg-white rounded-2xl p-6 border border-black/10">
              <div className={`text-[10px] font-bold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full w-fit ${isCC ? 'bg-[#D81B60] text-white' : 'text-[#E6B800] bg-[#0A2919]'}`}>
                {item.step}
              </div>
              <h3 className={`text-xl font-bold ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'} mt-3`}>{item.title}</h3>
              <p className={`text-xs ${isCC ? 'text-[#495057]' : 'text-[#0E3A24]/70'} mt-1.5 leading-relaxed`}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 11. CELEBRATION ADD-ONS (#shop) ─── */}
      <section id="shop" className={`${T.addonsBg} py-16 px-4 sm:px-8`}>
        <div className="max-w-[1380px] mx-auto">
          <div className="text-center mb-10">
            <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${T.sectionMuted}`}>Gifts &amp; Bouquets</p>
            <h2 className={`text-4xl font-medium ${T.sectionHeading}`} style={{ fontFamily: 'var(--font-cormorant), serif' }}>
              Complete your <em className="italic">celebration.</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ADDONS.map((ad) => (
              <div key={ad.id} className={`${T.addonsCardBg} rounded-3xl p-4 border flex flex-col justify-between`}>
                <div>
                  <div className="h-40 rounded-2xl overflow-hidden bg-white">
                    <img src={ad.image} alt={ad.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className={`font-bold ${T.sectionHeading} mt-3`}>{ad.name}</h3>
                  <p className={`text-xs ${T.sectionMuted} mt-1`}>{ad.desc}</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className={`font-extrabold ${T.sectionHeading}`}>₹{ad.price}</span>
                  <button
                    onClick={() => {
                      addItem({
                        productId: ad.id,
                        variantId: `${ad.id}-std`,
                        name: ad.name,
                        image: ad.image,
                        weight: 'Standard',
                        price: ad.price,
                        quantity: 1,
                      });
                      setCartOpen(true);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase cursor-pointer ${T.primaryBtn}`}
                  >
                    + Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 12. CUSTOM THEME CAKES ENQUIRY (#banquet) ─── */}
      <section id="banquet" className="py-16 px-4 sm:px-8 max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${isCC ? 'text-[#D81B60]' : 'text-[#0E3A24]/60'}`}>Bespoke Studio</p>
          <h2 className={`text-4xl sm:text-5xl font-medium ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'}`} style={{ fontFamily: 'var(--font-cormorant), serif' }}>
            Celebrate with us. <em className="italic">You dream, we bake.</em>
          </h2>
          <ul className={`space-y-2.5 text-sm ${isCC ? 'text-[#333333]' : 'text-[#0E3A24]/80'} pt-2`}>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-700" /> Multi-tier wedding &amp; engagement cakes up to 15kg</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-700" /> 3D fondant theme cakes &amp; edible photo cakes</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-700" /> Live 5-minute banquet baking counters in Vadodara</li>
          </ul>
        </div>
        <div className={`lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border ${isCC ? 'border-[#D81B60]/20' : 'border-[#0E3A24]/15'} shadow-sm`}>
          {customSent ? (
            <div className="text-center py-8">
              <div className="text-3xl mb-2">🎂</div>
              <h3 className={`text-xl font-bold ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'}`}>Enquiry Received!</h3>
              <p className={`text-xs ${isCC ? 'text-[#495057]' : 'text-[#0E3A24]/70'} mt-1`}>Chef Bipul Singh&apos;s team will message you on WhatsApp shortly.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setCustomSent(true);
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <input required placeholder="Your Name" className={`rounded-xl border ${isCC ? 'border-[#D81B60]/25' : 'border-[#0E3A24]/20'} px-4 py-2.5 text-xs`} />
              <input required placeholder="WhatsApp Mobile (+91)" className={`rounded-xl border ${isCC ? 'border-[#D81B60]/25' : 'border-[#0E3A24]/20'} px-4 py-2.5 text-xs`} />
              <input required placeholder="Occasion & Weight (e.g. 3kg Wedding)" className={`rounded-xl border ${isCC ? 'border-[#D81B60]/25' : 'border-[#0E3A24]/20'} px-4 py-2.5 text-xs`} />
              <input required placeholder="Delivery Date & Vadodara Locality" className={`rounded-xl border ${isCC ? 'border-[#D81B60]/25' : 'border-[#0E3A24]/20'} px-4 py-2.5 text-xs`} />
              <button
                type="submit"
                className={`sm:col-span-2 rounded-full py-3 text-xs font-bold uppercase tracking-wider cursor-pointer ${T.primaryBtn}`}
              >
                Send Custom Cake Enquiry →
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ─── 13. SWEET TRIVIA CAROUSEL (#trivia) ─── */}
      <section id="trivia" className={`${T.triviaBg} py-14 px-4 text-center`}>
        <div className="max-w-3xl mx-auto">
          <p className={`text-[11px] font-bold uppercase tracking-[0.25em] ${T.triviaKicker}`}>~ SWEET TRIVIA ~</p>
          <blockquote
            className="mt-4 text-2xl sm:text-3xl italic font-medium leading-relaxed"
            style={{ fontFamily: 'var(--font-cormorant), serif' }}
          >
            &ldquo;{TRIVIA_QUOTES[triviaIdx]}&rdquo;
          </blockquote>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={() => setTriviaIdx((prev) => (prev - 1 + TRIVIA_QUOTES.length) % TRIVIA_QUOTES.length)}
              className="rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold hover:bg-white/10 cursor-pointer"
            >
              ← Previous Trivia
            </button>
            <button
              onClick={() => setTriviaIdx((prev) => (prev + 1) % TRIVIA_QUOTES.length)}
              className="rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold hover:bg-white/10 cursor-pointer"
            >
              Next Trivia →
            </button>
          </div>
        </div>
      </section>

      {/* ─── 14. REVIEWS & CAKE CLUB SPLIT ─── */}
      <section id="reviews" className="grid grid-cols-1 lg:grid-cols-12">
        <div className={`lg:col-span-7 ${isCC ? 'bg-[#FFF9FB]' : 'bg-[#FAF6EC]'} px-6 sm:px-12 py-14`}>
          <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${isCC ? 'text-[#D81B60]' : 'text-[#0E3A24]/60'}`}>Sweet Little Notes</p>
          <h2 className={`text-4xl font-medium ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'} mt-1 mb-6`} style={{ fontFamily: 'var(--font-cormorant), serif' }}>
            Loved across <em className="italic">Vadodara.</em>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'Riya Patel', area: 'Alkapuri', text: 'Ordered Belgian Truffle at 9 PM and it arrived chilled before 11 PM!' },
              { name: 'Karan Mehta', area: 'Gotri Road', text: 'Best 100% eggless Red Velvet in Vadodara. Super moist sponge.' },
              { name: 'Sneha Shah', area: 'Manjalpur', text: 'Always fresh live cakes — my family orders every birthday here.' },
              { name: 'Aakash Joshi', area: 'Akota', text: 'The 2-hour express delivery saved our surprise anniversary party!' },
            ].map((rv) => (
              <div key={rv.name} className={`bg-white p-4 rounded-2xl border ${isCC ? 'border-[#D81B60]/15' : 'border-[#0E3A24]/10'}`}>
                <div className="text-amber-500 text-xs mb-1">★★★★★</div>
                <p className={`text-xs ${isCC ? 'text-[#333333]' : 'text-[#0E3A24]/80'}`}>&ldquo;{rv.text}&rdquo;</p>
                <div className={`mt-2 text-[11px] font-bold ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'}`}>{rv.name} · {rv.area}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={`${T.darkSectionBg} lg:col-span-5 px-6 sm:px-12 py-14 flex flex-col justify-center`}>
          <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${T.darkKicker}`}>Stay In Touch</p>
          <h2 className="text-4xl font-medium mt-1" style={{ fontFamily: 'var(--font-cormorant), serif' }}>
            Sweet perks for your inbox.
          </h2>
          {clubJoined ? (
            <p className="mt-4 text-sm text-emerald-300 font-semibold">🎉 Welcome to the Cake Club! Your 10% code: CAKE10</p>
          ) : (
            <div className="mt-5 space-y-3">
              <input
                value={clubPhone}
                onChange={(e) => setClubPhone(e.target.value)}
                placeholder="Enter WhatsApp Number"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-xs text-white placeholder:text-white/50"
              />
              <button
                onClick={() => clubPhone && setClubJoined(true)}
                className={`w-full rounded-full py-3 text-xs font-bold uppercase tracking-wider cursor-pointer ${T.darkCtaBtn}`}
              >
                Join Cake Club (Free 10% Off)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── 15. FOOTER ─── */}
      <footer className={`${T.footerBg} py-10 px-6 pb-24`}>
        <div className="max-w-[1380px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Cake Connection" className="h-8 w-auto object-contain brightness-0 invert" />
            <span>© 2026 Cake Connection Vadodara · 100% Pure Eggless Live Bakery</span>
          </div>
          <div className="flex flex-wrap gap-5">
            <Link href="/cakes" className={T.footerHover}>All Cakes</Link>
            <Link href="/cart" className={T.footerHover}>Cart</Link>
            <Link href="/checkout" className={T.footerHover}>Checkout</Link>
            <Link href="/admin/cakes" className={T.footerHover}>Admin</Link>
          </div>
        </div>
      </footer>

      {/* ─── FLOATING VIEW CART BUTTON & CHEF WHATSAPP WIDGET ─── */}
      <button
        onClick={() => setCartOpen(true)}
        className={`fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold shadow-2xl border hover:scale-105 transition-transform cursor-pointer ${
          isCC
            ? 'bg-[#D81B60] text-white border-white/40'
            : 'bg-[#0E3A24] text-white border-[#E6B800]/50'
        }`}
      >
        <ShoppingBag className={`w-4 h-4 ${isCC ? 'text-white' : 'text-[#F3C81A]'}`} />
        <span>View Cart ({totalCartItems})</span>
      </button>

      <a
        href="https://wa.me/917203824012?text=Hi%20Cake%20Connection!%20Need%20help%20choosing%20a%20cake."
        target="_blank"
        rel="noreferrer"
        className={`fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-bold ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'} shadow-2xl border ${isCC ? 'border-[#D81B60]/20' : 'border-[#0E3A24]/15'} hover:scale-105 transition-transform`}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
        <MessageCircle className="w-4 h-4 text-emerald-600" />
        <span className="uppercase tracking-wider text-[10px]">Let&apos;s Chat...</span>
      </a>

      {/* ─── SLIDE-OVER CART DRAWER (WIRED TO REAL STORE & CHECKOUT) ─── */}
      {cartOpen && (
        <div
          onClick={() => setCartOpen(false)}
          className="fixed inset-0 z-[200] flex justify-end bg-black/50 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md ${T.drawerBg} h-full flex flex-col justify-between p-6 shadow-2xl`}
          >
            <div className={`flex items-center justify-between border-b ${isCC ? 'border-[#D81B60]/20' : 'border-[#0E3A24]/15'} pb-4`}>
              <h3 className={`text-2xl font-semibold ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'}`} style={{ fontFamily: 'var(--font-cormorant), serif' }}>
                Your Cake Box ({totalCartItems})
              </h3>
              <button type="button" onClick={() => setCartOpen(false)} className="p-2 rounded-full hover:bg-black/5 cursor-pointer relative z-10">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {cartItems.length === 0 ? (
                <div className={`text-center py-16 text-sm ${isCC ? 'text-[#D81B60]' : 'text-[#0E3A24]/60'}`}>
                  Your cake box is empty. Click any orbiting or featured cake to add!
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={`${item.productId}-${item.variantId}`} className={`bg-white rounded-2xl p-3 border ${isCC ? 'border-[#D81B60]/15' : 'border-[#0E3A24]/10'} flex items-center gap-3`}>
                    <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-bold ${isCC ? 'text-[#212121]' : 'text-[#0E3A24]'} truncate`}>{item.name}</div>
                      <div className={`text-[11px] ${isCC ? 'text-[#D81B60]' : 'text-[#0E3A24]/60'}`}>{item.weight} · ₹{item.price}</div>
                      <div className="flex items-center gap-2 mt-1.5">
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, Math.max(1, item.quantity - 1))}
                          className={`p-1 rounded ${isCC ? 'bg-[#FFF9FB]' : 'bg-[#FAF6EC]'} cursor-pointer`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                          className={`p-1 rounded ${isCC ? 'bg-[#FFF9FB]' : 'bg-[#FAF6EC]'} cursor-pointer`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.productId, item.variantId)}
                          className="ml-auto text-rose-600 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className={`border-t ${isCC ? 'border-[#D81B60]/20' : 'border-[#0E3A24]/15'} pt-4 space-y-3`}>
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-bold">₹{cartSubtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-xs text-emerald-700 font-semibold">
                <span>Vadodara Delivery</span>
                <span>{cartSubtotal >= 499 ? 'FREE' : '₹49'}</span>
              </div>
              <Link
                href="/checkout"
                className={`block w-full text-center rounded-full py-3.5 text-xs font-bold uppercase tracking-wider ${T.primaryBtn}`}
              >
                Proceed to Checkout →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
