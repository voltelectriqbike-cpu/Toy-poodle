import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/components/StoreContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CartDrawer } from '@/components/CartDrawer';
import { InquiryModal } from '@/components/InquiryModal';
import { getSiteUrl, US_SEO_KEYWORDS } from '@/data/seo';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Toy Poodle for Sale USA | Miniature Toy Poodle',
    template: '%s | Toy Poodle for Sale USA',
  },
  description:
    'Looking for a Toy Poodle for sale in the USA? Explore health-tested AKC Toy and Miniature Poodle puppies with a 10-year guarantee and 50-state delivery.',
  keywords: US_SEO_KEYWORDS,
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/',
    },
  },
  openGraph: {
    title: 'Toy Poodle for Sale USA | Miniature Toy Poodle',
    description:
      'Looking for a Toy Poodle for sale in the USA? Health-tested AKC Toy & Miniature Poodle puppies with a 10-year guarantee and nationwide delivery.',
    url: siteUrl,
    siteName: 'Miniature Toy Poodle',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/hero_cover.jpg',
        width: 1200,
        height: 800,
        alt: 'Toy Poodle for sale in the USA — apricot Toy Poodle puppies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Toy Poodle for Sale USA | Miniature Toy Poodle',
    description:
      'Looking for a Toy Poodle for sale in the USA? Health-tested AKC Toy & Miniature Poodle puppies with nationwide flight nanny delivery.',
    images: ['/images/hero_cover.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  other: {
    'geo.region': 'US',
    'geo.placename': 'United States',
    'geo.country': 'US',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Miniature Toy Poodle',
    url: siteUrl,
    image: `${siteUrl}/images/hero_cover.jpg`,
    telephone: '+1-660-851-8508',
    email: 'adopt@miniaturetoypoodle.com',
    priceRange: '$3,000 - $4,000',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '6131 Ronald Reagan Dr',
      addressLocality: 'Lake St Louis',
      addressRegion: 'MO',
      postalCode: '63367',
      addressCountry: 'US',
    },
    areaServed: [
      {
        '@type': 'Country',
        name: 'United States',
      },
      {
        '@type': 'City',
        name: 'Auburn',
        containedInPlace: {
          '@type': 'State',
          name: 'Washington',
        },
      },
    ],
    description:
      'Ethical AKC Toy Poodle and Miniature Poodle breeders in the United States offering OFA and Embark DNA health-tested Red Toy, Teacup, Phantom, and Miniature Poodle puppies with nationwide flight nanny delivery.',
  };

  return (
    <html
      lang="en-US"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-[#FAF8F5] text-[#2C2623] flex flex-col selection:bg-[#C87D55] selection:text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <StoreProvider>
          <SiteHeader />
          <main className="flex-grow">{children}</main>
          <SiteFooter />
          <CartDrawer />
          <InquiryModal />
        </StoreProvider>
      </body>
    </html>
  );
}
