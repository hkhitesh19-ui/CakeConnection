# 🎂 CakeConnection.in — Production E-Commerce & Operations Platform

A full-stack, conversion-focused D2C e-commerce platform for **100% pure eggless live cakes, flowers, and celebrations** in Vadodara, built with **Next.js 16 (App Router), TypeScript, Zustand, Tailwind CSS, PostgreSQL/Supabase, Razorpay, and Three.js**.

---

## 🏗️ System Architecture

```text
Customer Browser (Next.js 16 App Router + Zustand Cart + 3D/Editorial UI)
   │
   ├──► Storefront & SEO Layer (/cakes, /homepage2, /cakes/vadodara/[locality], /sitemap.xml)
   ├──► AI Concierge (/api/ai/cake-concierge) ──► Natural-language budget/flavour/urgency matching
   ├──► Attribution & Privacy (captureAttribution UTM + /api/privacy GDPR Export/Erasure + Cookie Consent)
   │
   ▼
API & Business Logic Layer (Next.js Route Handlers + Rate Limiting + Zod)
   ├──► /api/products & /api/admin/products (Real-time merged catalog + permanent delete persistence)
   ├──► /api/payments/create-order & /api/payments/verify (Razorpay HMAC-SHA256 verification)
   ├──► /api/orders & /api/orders/[id]/status (Rate-limited + Email/WhatsApp lifecycle notifications)
   ├──► /api/analytics/summary (Live AOV, revenue, channel attribution, delivery split)
   └──► /api/order/send-invoice (Nodemailer SMTP + PDFKit invoice attachment)
   │
   ▼
Data & Hosting Infrastructure (Hostinger KVM VPS + Nginx + PM2 + Cloudflare)
```

---

## 🚀 Engineering Highlights & Solved Business Problems

1. **Real-Time Ops & Zero-Cache Pricing Sync:** Replaced static build-time pricing with `force-dynamic` `/api/products` + `no-store` hydration so Admin edits in `/admin/cakes` reflect live immediately without rebuilds.
2. **Real-Time IST Delivery Buffer Logic:** Enforced a `3.5-hour` IST buffer on Same-Day slots and automatic `Today` date exclusion on Next-Day cakes across both Product Detail and Checkout pages.
3. **Automated Order Lifecycle & Invoices:** Triggered PDFKit invoice emails and automated status notifications (`Confirmed → Baking → Out for Delivery → Delivered`) via Nodemailer & WhatsApp Cloud API hooks.
4. **AI Workflows (Customer + Ops):** Built `/api/ai/cake-concierge` for natural-language cake discovery and `/api/ai/seo-brief` for 1-click SEO meta & WhatsApp pitch generation.
5. **Security, Attribution & GDPR/CCPA Readiness:** Added sliding-window rate limiting, admin auth guards, UTM/gclid/fbclid attribution capture, server-side GA4/Meta CAPI conversion dispatch, and customer data export/erasure (`/api/privacy`).
6. **Automated Regression Guardrails & Testing:** CI prebuild checks (`scripts/check-regressions.mjs`), Vitest unit/API tests (`npm run test:unit`), Playwright E2E specs (`npm run test:e2e`), and GitHub Actions CI (`.github/workflows/ci.yml`).

---

## 🧪 Verification & Commands

```bash
cd next-app
npm run check:rules   # Regression guardrails from Resolved_Errors.md
npx tsc --noEmit      # Strict TypeScript check
npm run test:unit     # Vitest unit & API tests
npm run test:e2e      # Playwright E2E browser tests
npm run build         # Production Next.js build
node scripts/daily-ops-digest.mjs
```
