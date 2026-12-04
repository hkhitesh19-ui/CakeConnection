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
  title: 'Online Cake Delivery in Vadodara | Cake Connection',
  description: `Order fresh 100% eggless live cakes online in Vadodara. Same-day delivery in 2–4 hrs (by ${SAME_DAY_CUTOFF}), midnight delivery & free home delivery above ₹${FREE_DELIVERY_ABOVE}.`,
  keywords: [
    'online cake delivery in vadodara',
    'cake order online in vadodara',
    'cake delivery vadodara',
    'eggless cake delivery vadodara',
    'same day cake delivery vadodara',
  ],
  alternates: {
    canonical: `${BASE}/online-cake-delivery-vadodara`,
  },
  openGraph: {
    title: 'Online Cake Delivery in Vadodara | Cake Connection',
    description: `Fresh 100% eggless live cakes delivered across Vadodara in 2–4 hours. Free home delivery above ₹${FREE_DELIVERY_ABOVE}.`,
    url: `${BASE}/online-cake-delivery-vadodara`,
    images: [{ url: '/images/hero-cake.png', width: 1200, height: 630 }],
  },
}

const faqs = [
  {
    question: 'How do I order a cake online in Vadodara from CakeConnection?',
    answer: `Pick your cake flavor and weight (500g, 1kg, or custom 2kg+), enter your cake message, select same-day (order by ${SAME_DAY_CUTOFF}) or midnight (order by ${MIDNIGHT_CUTOFF}) slot, and checkout online or via WhatsApp on ${siteConfig.contact.phone}.`,
  },
  {
    question: 'Is free home delivery available for online cake orders in Vadodara?',
    answer: `Yes! CakeConnection offers free home delivery across Vadodara on all orders above ₹${FREE_DELIVERY_ABOVE}. Standard same-day delivery takes 2–4 hours, with 90-minute express delivery in Alkapuri.`,
  },
  {
    question: 'Are all online cakes 100% eggless and freshly baked?',
    answer: 'Yes, every cake at CakeConnection is 100% eggless and baked fresh to order in our Vadodara kitchen — including Chocolate Truffle, Red Velvet, Photo Cakes, and Designer Cakes.',
  },
  {
    question: 'Which areas in Vadodara do you cover for online cake delivery?',
    answer: `We deliver to ${LOCALITIES.map(l => l.name).join(', ')}. Midnight delivery (11 PM–12 AM) is available in select areas for ₹${MIDNIGHT_CHARGE} extra.`,
  },
]

export default function OnlineCakeDeliveryVadodara() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: BASE },
        { name: 'Online Cake Delivery Vadodara', url: `${BASE}/online-cake-delivery-vadodara` },
      ]} />

      <main className="py-12 bg-background-primary text-text-primary">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-gradient-rose text-center mb-6">
              Online Cake Delivery in Vadodara
            </h1>

            <div className="p-6 rounded-2xl bg-surface-secondary border border-border-secondary mb-10 text-base sm:text-lg leading-relaxed text-text-secondary space-y-4">
              <p>
                Order fresh, 100% eggless live cakes online in Vadodara with CakeConnection. Whether you are planning a birthday surprise in Manjalpur, an anniversary in Alkapuri, or a celebration in Gotri, our kitchen bakes every cake fresh to order and delivers within 2–4 hours.
              </p>
              <p>
                Enjoy free home delivery on orders above ₹{FREE_DELIVERY_ABOVE}, same-day dispatch for orders placed before {SAME_DAY_CUTOFF}, and midnight cake delivery (11 PM–12 AM) for orders placed before {MIDNIGHT_CUTOFF}.
              </p>
            </div>

            <ProductListings category="online" />

            <section className="my-12 p-6 rounded-2xl bg-surface-secondary border border-border-secondary">
              <h2 className="font-display text-2xl font-bold text-white mb-4">
                Vadodara Delivery Areas &amp; Same-Day Slots
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                {LOCALITIES.map(loc => (
                  <Link
                    key={loc.slug}
                    href={`/cakes/vadodara/${loc.slug}`}
                    className="p-3 rounded-xl bg-background-primary border border-border-secondary hover:border-rose-400 transition-colors"
                  >
                    <span className="font-semibold text-white block">{loc.name}</span>
                    <span className="text-text-secondary">{loc.etaText} · {loc.pincode}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3 text-sm">
                <Link href="/best-cake-shop-vadodara" className="text-rose-400 hover:underline">Best Cake Shop in Vadodara</Link>
                <Link href="/same-day-cake-delivery-vadodara" className="text-rose-400 hover:underline">Same-Day Delivery</Link>
                <Link href="/eggless-cake-delivery-vadodara" className="text-rose-400 hover:underline">100% Eggless Cakes</Link>
                <Link href="/birthday-cake-vadodara" className="text-rose-400 hover:underline">Birthday Cakes</Link>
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
