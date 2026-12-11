import type { Metadata } from 'next';
import Link from 'next/link';
import { PUPPIES } from '@/data/puppies';
import { getSiteUrl, US_SEO_KEYWORDS } from '@/data/seo';
import { PuppiesCatalogClient } from '@/components/PuppiesCatalogClient';

const baseUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Available Toy & Miniature Poodles',
  description:
    'Browse AKC Toy Poodle and Miniature Poodle puppies for sale ($700–$900, $200 deposit). Health-tested with a 10-year guarantee and 50-state US delivery.',
  keywords: US_SEO_KEYWORDS,
  alternates: {
    canonical: `${baseUrl}/puppies`,
  },
  openGraph: {
    title: 'Available Toy & Miniature Poodles | Miniature Toy Poodle',
    description:
      'Browse AKC Toy Poodle and Miniature Poodle puppies for sale ($700–$900, $200 deposit) with nationwide US flight nanny delivery.',
    url: `${baseUrl}/puppies`,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/hero_cover.jpg',
        width: 1200,
        height: 800,
        alt: 'Available Toy and Miniature Poodle puppies for sale in the USA',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Available Toy & Miniature Poodles | Miniature Toy Poodle',
    description:
      'Browse AKC Toy Poodle and Miniature Poodle puppies for sale ($700–$900, $200 deposit) across the USA.',
    images: ['/images/hero_cover.jpg'],
  },
};

export default function PuppiesCatalogPage() {
  const catalogJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Available Toy & Miniature Poodles for Sale USA',
        url: `${baseUrl}/puppies`,
        description:
          'Available AKC Toy Poodle and Miniature Poodle puppies for sale across all 50 US states.',
      },
      {
        '@type': 'ItemList',
        name: 'Available Toy and Miniature Poodle Puppies for Sale in the USA',
        itemListElement: PUPPIES.map((puppy, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Product',
            name: `${puppy.name} — ${puppy.color} ${puppy.breed}`,
            url: `${baseUrl}/puppies/${puppy.id}`,
            image: `${baseUrl}${puppy.image}`,
            offers: {
              '@type': 'Offer',
              priceCurrency: 'USD',
              price: puppy.price,
              availability:
                puppy.status === 'Available'
                  ? 'https://schema.org/InStock'
                  : 'https://schema.org/OutOfStock',
            },
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: baseUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Available Puppies',
            item: `${baseUrl}/puppies`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(catalogJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <div className="py-12 px-6 max-w-7xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-xs text-[#2C2623]/60 mb-4 flex items-center gap-1.5">
          <Link href="/" className="hover:text-[#C87D55] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#2C2623] font-medium">Available Puppies</span>
        </nav>

        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C87D55] mb-2 block">
            AKC TOY &amp; MINIATURE POODLE BREEDERS · USA
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C2623] mb-3">
            Available Toy &amp; Miniature Poodles for Sale
          </h1>
          <p className="text-sm text-[#2C2623]/70 max-w-2xl">
            Browse health-tested Red Toy Poodles, Miniature Poodles, Apricot, and Chocolate puppies from Lake St Louis, MO. Backed by our 10-year genetic health guarantee with nationwide US delivery, including Auburn, WA, Denver, CO, and all 50 states.
          </p>
        </div>

        <PuppiesCatalogClient />
      </div>
    </>
  );
}
