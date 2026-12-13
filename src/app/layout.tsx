import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/components/StoreContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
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
    template: '%s | Miniature Toy Poodle',
  },
  description:
    'Toy Poodle for sale in the USA. Health-tested AKC Toy & Miniature Poodle puppies ($700–$900, $200 deposit) with a 10-year guarantee and 50-state delivery.',
  keywords: US_SEO_KEYWORDS,
  alternates: {
    canonical: siteUrl,
    languages: {
      'en-US': siteUrl,
    },
  },
  openGraph: {
    title: 'Toy Poodle for Sale USA | Miniature Toy Poodle',
    description:
      'Toy Poodle for sale in the USA. Health-tested AKC Toy & Miniature Poodle puppies ($700–$900, $200 deposit) with a 10-year guarantee and 50-state delivery.',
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
      'Toy Poodle for sale in the USA. Health-tested AKC Toy & Miniature Poodle puppies ($700–$900) with nationwide flight nanny delivery.',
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
    'geo.region': 'US-MO',
    'geo.placename': 'Lake St Louis, MO',
    'geo.country': 'US',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteGraphJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${siteUrl}/#organization`,
        name: 'Miniature Toy Poodle',
        url: siteUrl,
        image: `${siteUrl}/images/hero_cover.jpg`,
        email: 'adopt@miniaturetoypoodle.com',
        priceRange: '$700 - $900',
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
            name: 'Lake St Louis',
            containedInPlace: {
              '@type': 'State',
              name: 'Missouri',
            },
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
          'Ethical AKC Toy Poodle and Miniature Poodle breeders in the United States offering OFA and Embark DNA health-tested Red Toy, Teacup, Chocolate, and Miniature Poodle puppies with nationwide flight nanny delivery.',
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Miniature Toy Poodle',
        inLanguage: 'en-US',
        publisher: {
          '@id': `${siteUrl}/#organization`,
        },
      },
    ],
  };

  return (
    <html
      lang="en-US"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable}`}
    >
      <head>
        <meta
          name="google-site-verification"
          content="vwCFb8zd-GYQTWeukymE3Q4GSeyZs7CQEsRP2jMbBaQ"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\ngtag('config', 'AW-17761994310');`,
          }}
        />
        <script
          defer
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TQJ2554Q"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `function gtag_report_conversion(url, value, transactionId) {\n  var callback = function () {\n    if (typeof(url) != 'undefined') {\n      window.location = url;\n    }\n  };\n  var convValue = typeof(value) === 'number' && value > 0 ? value : 0.0;\n  var txId = typeof(transactionId) === 'string' ? transactionId : '';\n  gtag('event', 'conversion', {\n      'send_to': 'AW-17761994310/XBfdCOSh0ccbEMaMypVC',\n      'value': convValue,\n      'currency': 'USD',\n      'transaction_id': txId,\n      'event_callback': callback\n  });\n  return false;\n}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F5] text-[#2C2623] flex flex-col selection:bg-[#C87D55] selection:text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteGraphJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <StoreProvider>
          <SiteHeader />
          <main className="flex-grow">{children}</main>
          <SiteFooter />
          <InquiryModal />
        </StoreProvider>
      </body>
    </html>
  );
}
