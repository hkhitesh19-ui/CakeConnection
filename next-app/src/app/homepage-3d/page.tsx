'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Box, Layers, Database, Palette } from 'lucide-react';

const OPTIONS = [
  {
    id: 1,
    href: '/homepage-3d/option-1',
    badge: 'OPTION 1 · SAFE PREVIEW + REAL DB',
    title: 'Real Database + 3D Editorial',
    desc: '100% same editorial 3D layout (Split-curtain radial intro, orbiting hero cakes, dark green spotlight, Vadodara map), directly wired to live /api/products & real Cart/Checkout.',
    icon: Database,
    highlight: 'Recommended for Safe Staging',
  },
  {
    id: 2,
    href: '/homepage-3d/option-2',
    badge: 'OPTION 2 · MAIN HOMEPAGE STYLE',
    title: '3D Hero + 4 Admin Subcategories',
    desc: 'Combines the 3D editorial Hero & Dark Green Spotlight with your 4 live Admin-controlled Subcategory Carousels (2-Hr Express, Best Seller, Same Day, Next Day).',
    icon: Layers,
    highlight: 'Best for Live Homepage Upgrade',
  },
  {
    id: 3,
    href: '/homepage-3d/option-3',
    badge: 'OPTION 3 · EXACT STUDIO CLONE',
    title: '100% Exact Studio Demo + Real Cart',
    desc: 'Exact 7 studio cakes, exact copy, exact pricing (₹499–₹799) & animations from cakeconnection.vercel.app, wired to your real /cart & /checkout.',
    icon: Sparkles,
    highlight: 'Pure Reference Match',
  },
  {
    id: 4,
    href: '/homepage-3d/option-4',
    badge: 'OPTION 4 · REAL CAKE CUTOUTS',
    title: 'Real Catalog Cutout Edition',
    desc: 'Uses your real 114+ Cake Connection catalog photos framed as circular studio cutouts in the Radial Intro, Hero Orbit, and Dark Green Spotlight.',
    icon: Palette,
    highlight: 'Real Product Photography',
  },
  {
    id: 5,
    href: '/homepage-3d/option-5',
    badge: 'OPTION 5 · TRUE WEBGL THREE.JS 3D',
    title: 'Interactive 360° Three.js 3D Cake',
    desc: 'Features a real-time 360° rotatable WebGL 3D Cake in the Dark Green Spotlight — drag to spin, switch 5 flavours, and morph 500g / 1kg / 2kg (2-tier) live!',
    icon: Box,
    highlight: 'True Interactive 3D WebGL',
  },
];

export default function Homepage3DHubPage() {
  return (
    <div className="min-h-screen bg-[#FAF6EC] text-[#0E3A24] py-12 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E6B800] px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-[#0A2919] mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Cake Connection · 3D Homepage Localhost Showcase
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-semibold text-[#0E3A24]">
            All 5 Interactive 3D Homepage Options
          </h1>
          <p className="mt-3 text-sm text-[#0E3A24]/75">
            Har option me full split-curtain radial intro, orbiting hero cakes, dark green interactive spotlight, Vadodara map, aur real Cart/Checkout integration hai. Kisi bhi card par click karke live test karein.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {OPTIONS.map((opt) => {
            const Icon = opt.icon;
            return (
              <Link
                key={opt.id}
                href={opt.href}
                className="group bg-white rounded-3xl p-6 border border-[#0E3A24]/15 shadow-xs hover:shadow-2xl hover:border-[#E6B800] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#0A2919] text-[#F3C81A] px-3 py-1 rounded-full">
                      {opt.badge}
                    </span>
                    <Icon className="w-5 h-5 text-[#0E3A24]/60 group-hover:text-[#E6B800] transition-colors" />
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-[#0E3A24] group-hover:text-[#165134]">
                    {opt.title}
                  </h2>
                  <p className="mt-2 text-xs text-[#0E3A24]/75 leading-relaxed">{opt.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#0E3A24]/10 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-emerald-700">{opt.highlight}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E6B800] px-4 py-1.5 text-xs font-bold text-[#0A2919] group-hover:translate-x-1 transition-transform">
                    Open View <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E3A24]/70 hover:text-[#0E3A24]"
          >
            ← Back to Current Live Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
