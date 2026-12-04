import { Metadata } from 'next'
import Link from 'next/link'
import FAQSchema from '@/components/schema/FAQSchema'
import BreadcrumbSchema from '@/components/schema/BreadcrumbSchema'
import ProductListings from '@/components/seo/ProductListings'
import { Container } from '@/components/ui'
import { LOCALITIES, FREE_DELIVERY_ABOVE, SAME_DAY_CUTOFF, MIDNIGHT_CUTOFF, MIDNIGHT_CHARGE } from '@/data/localities'
import { siteConfig } from '@/config/site.config'

const BASE = 'https://cakeconnection.in'

export const metadata: Metadata = {
  title: 'Best Cake Shop in Vadodara — Free Home Delivery',
  description: `CakeConnection is Vadodara's trusted 100% eggless live cake bakery. Free home delivery above ₹${FREE_DELIVERY_ABOVE} across Manjalpur, Alkapuri, Gotri & Akota. Order before ${SAME_DAY_CUTOFF}.`,
  keywords: [
    'best cake shop in vadodara',
    'best cake shop in vadodara free home delivery',
    'best cake shop in manjalpur',
    'live cake bakery vadodara',
    'cake shop near me vadodara',
  ],
  alternates: {
    canonical: `${BASE}/best-cake-shop-vadodara`,
  },
  openGraph: {
    title: 'Best Cake Shop in Vadodara — Free Home Delivery | Cake Connection',
    description: `Fresh 100% eggless live cakes with free home delivery above ₹${FREE_DELIVERY_ABOVE} across Vadodara.`,
    url: `${BASE}/best-cake-shop-vadodara`,
    images: [{ url: '/images/hero-cake.png', width: 1200, height: 630 }],
  },
}

const faqs = [
  {
    question: 'Why is CakeConnection rated among the best cake shops in Vadodara?',
    answer: 'Every cake is 100% eggless, baked fresh to order, and customizable with edible photos or theme designs. We deliver across 12+ Vadodara neighborhoods within 2–4 hours.',
  },
  {
    question: 'Does CakeConnection offer free home delivery in Vadodara?',
    answer: `Yes, home delivery is completely free across Vadodara on orders above ₹${FREE_DELIVERY_ABOVE}. Place your same-day order before ${SAME_DAY_CUTOFF} or midnight order before ${MIDNIGHT_CUTOFF} (₹${MIDNIGHT_CHARGE} midnight slot charge).`,
  },
  {
    question: 'Can I order cakes for Manjalpur, Alkapuri, and Gotri?',
    answer: `Yes! Alkapuri (90 min express), Gotri (2 hrs), Manjalpur (2 hrs), Akota, Sayajigunj, Fatehgunj, and Karelibaug are all covered daily. Call or WhatsApp ${siteConfig.contact.phone} for custom bulk orders.`,
  },
]

export default function BestCakeShopVadodara() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: BASE },
        { name: 'Best Cake Shop in Vadodara', url: `${BASE}/best-cake-shop-vadodara` },
      ]} />

      <main className="py-12 bg-background-primary text-text-primary">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-gradient-rose text-center mb-6">
              Best Cake Shop in Vadodara with Free Home Delivery
            </h1>

            <div className="p-6 rounded-2xl bg-surface-secondary border border-border-secondary mb-10 text-base sm:text-lg leading-relaxed text-text-secondary space-y-4">
              <p>
                Looking for the best cake shop in Vadodara with free home delivery? CakeConnection specializes in freshly baked, 100% eggless live cakes, photo cakes, and flower bouquet combos crafted daily for Vadodara celebrations.
              </p>
              <p>
                Orders above ₹{FREE_DELIVERY_ABOVE} qualify for free doorstep delivery across Vadodara — including Manjalpur, Alkapuri, Gotri, Akota, Sayajigunj, and Old Padra Road — in 2 to 4 hours.
              </p>
            </div>

            <ProductListings category="cakes" />

            <section className="my-12 p-6 rounded-2xl bg-surface-secondary border border-border-secondary">
              <h2 className="font-display text-2xl font-bold text-white mb-4">
                Popular Neighborhoods We Deliver To
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                {LOCALITIES.slice(0, 6).map(loc => (
                  <Link
                    key={loc.slug}
                    href={`/cakes/vadodara/${loc.slug}`}
                    className="p-3 rounded-xl bg-background-primary border border-border-secondary hover:border-rose-400 transition-colors"
                  >
                    <span className="font-semibold text-white block">Cake Shop in {loc.name}</span>
                    <span className="text-text-secondary">{loc.etaText} · {loc.pincode}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3 text-sm">
                <Link href="/online-cake-delivery-vadodara" className="text-rose-400 hover:underline">Online Cake Delivery</Link>
                <Link href="/cakes/vadodara/manjalpur" className="text-rose-400 hover:underline">Best Cake Shop in Manjalpur</Link>
                <Link href="/same-day-cake-delivery-vadodara" className="text-rose-400 hover:underline">Same-Day Delivery</Link>
                <Link href="/designer-cake-vadodara" className="text-rose-400 hover:underline">Designer Cakes</Link>
              </div>
            </section>

            <section className="my-12">
              <h2 className="font-display text-3xl font-bold text-white mb-6 text-center">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div key={i} className="p-6 rounded-xl bg-surface-secondary border border-border-secondary">
                    <h3 className="text-lg font-semibold text-white mb-2">{faq.question}</h3>
                    <p className="text-text-secondary leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </Container>
      </main>
    </>
  )
}
