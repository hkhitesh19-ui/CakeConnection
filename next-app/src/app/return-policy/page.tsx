import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Return & Refund Policy | Cake Connection',
  description: 'Freshly baked eggless cakes return, replacement, and refund policy for Cake Connection Vadodara.',
};

export default function ReturnPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-6 text-sm text-gray-700 leading-relaxed">
      <h1 className="text-3xl font-bold text-gray-900">Return &amp; Refund Policy</h1>
      <p>Because all cakes and flower bouquets at Cake Connection are freshly baked and handcrafted to order (100% pure veg &amp; eggless), perishable items cannot be returned once delivered in good condition.</p>
      <h2 className="text-lg font-bold text-gray-900">When You Qualify for Replacement or Refund</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>Wrong cake flavour, weight, or design delivered compared to your confirmed order.</li>
        <li>Severe transit damage reported with unboxing photo/video within 2 hours of delivery on WhatsApp (+91 72038 24012).</li>
        <li>Order cancellation requested at least 6 hours prior to scheduled delivery slot.</li>
      </ul>
      <p>Approved refunds are processed to the original payment method within 5–7 business days.</p>
    </div>
  );
}
