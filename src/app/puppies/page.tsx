import type { Metadata } from 'next';
import { PUPPIES } from '@/data/puppies';
import { getSiteUrl, US_SEO_KEYWORDS } from '@/data/seo';
import { PuppiesCatalogClient } from '@/components/PuppiesCatalogClient';

export const metadata: Metadata = {
  title: 'Toy & Miniature Poodles for Sale USA | Available Puppies',
  description:
    'Shop AKC Toy Poodle puppies and Miniature Poodles for sale across the USA. Filter Red Toy, Apricot, Phantom & Cream puppies with $500 reservation deposits.',
  keywords: US_SEO_KEYWORDS,
  alternates: {
    canonical: '/puppies',
  },
  openGraph: {
    title: 'Available Toy & Miniature Poodles for Sale USA',
    description:
      'Browse health-tested Red Toy Poodles, Teacup & Miniature Poodle puppies for sale with nationwide US flight nanny delivery.',
    url: `${getSiteUrl()}/puppies`,
    locale: 'en_US',
    type: 'website',
  },
};

export default function PuppiesCatalogPage() {
  const baseUrl = getSiteUrl();
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Available Toy and Miniature Poodle Puppies for Sale in the USA',
    itemListElement: PUPPIES.map((puppy, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${baseUrl}/puppies/${puppy.id}`,
      name: `${puppy.name} — ${puppy.color} ${puppy.breed}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <PuppiesCatalogClient />
    </>
  );
}
