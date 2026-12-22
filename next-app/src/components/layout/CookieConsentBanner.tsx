'use client';

import React, { useEffect, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';

const CONSENT_KEY = 'cc_cookie_consent_v1';

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(CONSENT_KEY)) {
        setVisible(true);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  if (!visible) return null;

  const accept = (level: 'all' | 'essential') => {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ level, at: new Date().toISOString() }));
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  return (
    <div className="fixed bottom-3 right-3 z-[80] max-w-sm rounded-2xl bg-white border border-gray-200 shadow-2xl p-4 text-xs text-gray-700">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 font-bold text-gray-900">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Privacy &amp; Cookie Preferences</span>
        </div>
        <button type="button" onClick={() => accept('essential')} className="text-gray-400 hover:text-gray-700 cursor-pointer">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <p className="mt-1.5 text-[11px] text-gray-500 leading-relaxed">
        We use essential cookies for your cart &amp; checkout, plus optional analytics to improve delivery times.
      </p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => accept('all')}
          className="flex-1 rounded-lg bg-[#D81B60] py-1.5 text-[11px] font-bold text-white hover:bg-[#AD1457] cursor-pointer"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => accept('essential')}
          className="flex-1 rounded-lg border border-gray-200 py-1.5 text-[11px] font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
        >
          Essential Only
        </button>
      </div>
    </div>
  );
}
