import { Metadata } from 'next';
import {
  LoadingScreen,
  HeroSection,
  CategoriesSection,
  ShopByOccasion,
  BestsellerCarousel,
  DeliveryBanner,
  ComboGifts,
  DeliverySection,
  TrustBadges,
  WhyChooseUsSection,
  Testimonials,
  InstagramGallery,
  FAQ,
  FooterCTA,
  FastDeliveryCarousel,
  CakeCategoryCarousel,
  CakeConciergeWidget,
  SignatureLuxurySection,
} from '@/components/home';

export const metadata: Metadata = {
  title: "Online Cake Delivery in Vadodara | Cake Connection",
  description: "Order fresh live cakes, custom birthday cakes & flower bouquets online at cakeconnection.in. Same-day & midnight delivery in Vadodara & Manjalpur. Order now!",
  keywords: "online cake delivery in vadodara, same day cake and flower delivery vadodara, best live cake shop in manjalpur vadodara, customized theme cake online vadodara, fresh flower bouquet delivery vadodara, live cake vadodara, midnight cake delivery manjalpur",
  alternates: {
    canonical: 'https://cakeconnection.in',
  },
};

export default function HomePage() {
  return (
    <>
      {/* Cinematic Loading Screen */}
      {/* Note: In Next.js, we can just render the client component that handles state */}
      <LoadingScreen />

      <div className="overflow-hidden bg-white text-text-primary">
        <HeroSection />
        <CakeConciergeWidget />
        <CategoriesSection />
        <ShopByOccasion />
        <SignatureLuxurySection />
        {/* 1. 2 Hours Superfast Delivery */}
        <CakeCategoryCarousel
          title="2 Hours Superfast Delivery"
          subtitle="Fresh live cakes baked & delivered to your doorstep in 2 hours across Vadodara"
          category="cakes"
          filterType="2hr"
          icon="⚡"
          viewAllLink="/cakes?delivery=2hr"
        />

        {/* 2. Best Seller Cakes */}
        <CakeCategoryCarousel
          title="Best Seller Cakes"
          subtitle="Vadodara's most loved & highly rated celebration cakes"
          category="cakes"
          filterType="bestseller"
          icon="⭐"
          viewAllLink="/cakes?bestseller=true"
        />

        {/* 3. Same Day Delivery */}
        <CakeCategoryCarousel
          title="Same Day Delivery"
          subtitle="Handcrafted fresh today with doorstep delivery across Vadodara"
          category="cakes"
          filterType="same-day"
          icon="🚚"
          viewAllLink="/cakes?delivery=same-day"
        />

        {/* 4. Next Day Delivery */}
        <CakeCategoryCarousel
          title="Next Day Delivery"
          subtitle="Designer & multi-tier celebration cakes prepared fresh for tomorrow"
          category="cakes"
          filterType="next-day"
          icon="📅"
          viewAllLink="/cakes?delivery=next-day"
        />
        <DeliveryBanner />
        <BestsellerCarousel
          title="Fresh Flower Bouquets"
          category="flowers"
          viewAllLink="/flowers"
        />
        <ComboGifts />
        <DeliverySection />
        <TrustBadges />
        <WhyChooseUsSection />
        <Testimonials />
        <InstagramGallery />
        <FAQ />
        <FooterCTA />
      </div>
    </>
  );
}
