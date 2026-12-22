import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Cake Connection Vadodara',
  description: 'Visit or message Cake Connection Live Cake Shop in Manjalpur, Vadodara.',
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-6 text-sm text-gray-700 leading-relaxed">
      <h1 className="text-3xl font-bold text-gray-900">Contact Cake Connection</h1>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-3 shadow-xs">
        <p><strong>Store Address:</strong> GF9 RutuPlatina Complex, Besides Duliram Pendawala, Eva Mall Rd, Manjalpur, Vadodara, Gujarat 390011</p>
        <p><strong>WhatsApp &amp; Order Support:</strong> <a href="https://wa.me/917203824012" className="text-brand-rose font-semibold underline">+91 72038 24012</a></p>
        <p><strong>Email:</strong> Order.CakeConnection@gmail.com</p>
        <p><strong>Timings:</strong> 9:00 AM – 12:00 AM Midnight (All 7 Days)</p>
      </div>
    </div>
  );
}
