import type { Metadata } from "next";
import "./globals.css";

// Bypass google font fetching in sandboxed environment during build
const geistSans = {
  variable: "--font-geist-sans",
  className: "font-sans",
};

const geistMono = {
  variable: "--font-geist-mono",
  className: "font-mono",
};

import OrganizationSchema from '@/components/schema/OrganizationSchema';

export const metadata: Metadata = {
  metadataBase: new URL('https://cakeconnection.in'),
  title: {
    template: '%s | CakeConnection Vadodara',
    default: 'Online Cake Delivery in Vadodara | Same Day | CakeConnection',
  },
  description: 'Order 100% eggless cakes, flowers & gifts online in Vadodara. Same-day delivery in 2–4 hours (cut-off 6 PM). Midnight delivery at ₹149. Birthday, designer, photo cakes. Free delivery above ₹999.',
  keywords: ['cake delivery vadodara', 'eggless cake vadodara', 'online cake order vadodara', 'birthday cake vadodara', 'same day cake delivery', 'midnight cake delivery vadodara', 'flower delivery vadodara'],
  authors: [{ name: 'CakeConnection', url: 'https://cakeconnection.in' }],
  creator: 'CakeConnection',
  publisher: 'CakeConnection',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://cakeconnection.in',
    siteName: 'CakeConnection',
    title: 'Online Cake Delivery in Vadodara | CakeConnection',
    description: 'Same-day eggless cake delivery in Vadodara. Fresh cakes, flowers & gifts.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CakeConnection — Online Cake Delivery Vadodara',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Cake Delivery in Vadodara | CakeConnection',
    description: 'Same-day eggless cake delivery in Vadodara.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,   // ✅ Allows AI Overviews & snippets to extract longer content
    },
  },
  verification: {
    google: 'k1iIk0gWj_4hbe-y6xqfTCU_8wLvJcGDs67kttncJYw',
  },
  alternates: {
    canonical: 'https://cakeconnection.in',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  manifest: '/site.webmanifest',
};

import Script from "next/script";
import { StoreLayoutWrapper } from "@/components/layout/StoreLayoutWrapper";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <OrganizationSchema />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {process.env.NEXT_PUBLIC_GA4_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA4_ID}');`}
            </Script>
          </>
        )}
        {process.env.NEXT_PUBLIC_META_PIXEL_ID && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${process.env.NEXT_PUBLIC_META_PIXEL_ID}');fbq('track','PageView');`}
          </Script>
        )}
        <StoreLayoutWrapper>
          {children}
        </StoreLayoutWrapper>
      </body>
    </html>
  );
}
