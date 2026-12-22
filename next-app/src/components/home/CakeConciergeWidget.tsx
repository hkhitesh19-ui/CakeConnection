'use client';

import React, { useState } from 'react';
import { Sparkles, Search, Plus, Check } from 'lucide-react';
import Link from 'next/link';
import { useCartStore, useUIStore } from '@/stores';

interface ConciergeMatch {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  weight: string;
}

export default function CakeConciergeWidget() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [matches, setMatches] = useState<ConciergeMatch[]>([]);
  const [addedId, setAddedId] = useState<string | null>(null);
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useUIStore((s) => s.addToast);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ai/cake-concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const json = await res.json();
      if (json.success) {
        setSummary(json.summary || '');
        setMatches(json.recommendations || []);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-5xl mx-auto my-8 px-4">
      <div className="rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50 via-white to-amber-50/40 p-6 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-700">
          <Sparkles className="w-4 h-4" /> AI Cake Concierge · Instant Match
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
          Tell us the occasion, flavour &amp; budget
        </h3>
        <form onSubmit={handleAsk} className="mt-4 flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='e.g. "Chocolate anniversary cake under 1000 for 2hr delivery"'
              className="w-full rounded-full border border-gray-200 bg-white pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-rose-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-[#D81B60] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#AD1457] cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Finding...' : 'Find Cakes'}
          </button>
        </form>

        {summary && <p className="mt-3 text-xs font-semibold text-emerald-700">{summary}</p>}

        {matches.length > 0 && (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {matches.map((m) => (
              <div key={m.id} className="bg-white rounded-2xl p-3 border border-gray-100 shadow-xs flex flex-col justify-between">
                <Link href={`/cakes/${m.slug}`} className="block">
                  <img src={m.image} alt={m.name} className="w-full h-32 object-cover rounded-xl" />
                  <div className="mt-2 text-xs font-bold text-gray-900 line-clamp-1">{m.name}</div>
                  <div className="text-[11px] text-gray-500">{m.weight} · ₹{m.price}</div>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    addItem({
                      productId: m.id,
                      variantId: `${m.id}-${m.weight}`,
                      name: m.name,
                      image: m.image,
                      weight: m.weight,
                      price: m.price,
                      quantity: 1,
                    });
                    setAddedId(m.id);
                    addToast({ type: 'success', message: `Added ${m.name} to cart!` });
                    setTimeout(() => setAddedId(null), 1500);
                  }}
                  className="mt-2 w-full rounded-lg bg-[#D81B60] py-1.5 text-[11px] font-bold text-white flex items-center justify-center gap-1 cursor-pointer"
                >
                  {addedId === m.id ? <><Check className="w-3 h-3" /> Added</> : <><Plus className="w-3 h-3" /> Add</>}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
