import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import LenisProvider from '@/components/LenisProvider';
import { Analytics } from '@vercel/analytics/next';

const magoa = localFont({
  src: './fonts/Magoa-FreeDemo.otf',
  variable: '--font-magoa',
  display: 'swap',
});

import { siteJsonLd } from '@/components/editorial/schema';

const SITE = 'https://harshapex.com.lk';
const OG = `${SITE}/media/social/01-og-harsh-apex.png`;
const TITLE = 'Harsh Apex | Web Design, POS & ERP Software Company in Galle, Sri Lanka';
const DESC =
  'Harsh Apex Digital Solutions designs and builds premium websites, e-commerce stores, POS & billing systems, ERP software and AI WhatsApp automation for businesses in Sri Lanka and the UAE. Based in Galle, Sri Lanka.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESC,
  applicationName: 'Harsh Apex Digital Solutions',
  authors: [{ name: 'Chamilka Harshan', url: SITE }],
  creator: 'Harsh Apex Digital Solutions',
  publisher: 'Harsh Apex Digital Solutions',
  keywords: [
    'Harsh Apex', 'Harsh Apex Digital Solutions', 'web design Galle', 'web design company Galle',
    'website developer Sri Lanka', 'web design Sri Lanka', 'e-commerce website Sri Lanka',
    'POS system Sri Lanka', 'billing software Sri Lanka', 'ERP software Sri Lanka',
    'AI chatbot Sri Lanka', 'WhatsApp automation Sri Lanka', 'branding and logo design Galle',
    'Next.js developer Sri Lanka', 'web design UAE', 'web developer Abu Dhabi',
  ],
  category: 'technology',
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: 'website',
    locale: 'en_LK',
    url: SITE,
    siteName: 'Harsh Apex Digital Solutions',
    title: TITLE,
    description: DESC,
    images: [{ url: OG, width: 1200, height: 630, alt: 'Harsh Apex Digital Solutions — Web, POS, ERP and AI', type: 'image/png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESC,
    images: [{ url: OG, width: 1200, height: 630, alt: 'Harsh Apex Digital Solutions — Web, POS, ERP and AI' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: { icon: '/logo.png', apple: '/logo.png' },
  other: {
    'geo.region': 'LK-31',
    'geo.placename': 'Galle, Sri Lanka',
    'geo.position': '6.0329;80.2168',
    ICBM: '6.0329, 80.2168',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-LK" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover" />
        <meta name="theme-color" content="#EFECE6" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteJsonLd),
          }}
        />
      </head>
      <body className={`${magoa.variable} bg-[#EFECE6] text-[#161514] antialiased overflow-x-clip w-full max-w-full min-h-screen transition-colors duration-500`}>
          <LenisProvider>
            {children}
          </LenisProvider>
        <Analytics />
      </body>
    </html>
  );
}
