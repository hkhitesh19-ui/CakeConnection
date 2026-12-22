import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy | Cake Connection',
  description: 'Same-day, 2-hour express, and midnight cake delivery across Vadodara.',
};

export default function ShippingPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-6 text-sm text-gray-700 leading-relaxed">
      <h1 className="text-3xl font-bold text-gray-900">Shipping &amp; Delivery Policy</h1>
      <p>Cake Connection delivers freshly baked 100% eggless cakes and flowers across all major localities of Vadodara including Manjalpur, Alkapuri, Gotri, Akota, Fatehgunj, Karelibaug, Sama, and Waghodia Road.</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>2-Hour Express Delivery:</strong> Available on selected live-kitchen cakes.</li>
        <li><strong>Same-Day Delivery:</strong> Slots open with a minimum 3.5-hour live preparation buffer.</li>
        <li><strong>Next-Day / Designer Cakes:</strong> Custom and multi-tier cakes require next-day advance booking.</li>
        <li><strong>Free Delivery:</strong> Free standard delivery on orders above ₹999 (₹49 below ₹999).</li>
      </ul>
    </div>
  );
}
