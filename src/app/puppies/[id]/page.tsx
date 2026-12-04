import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PUPPIES } from '@/data/puppies';
import { getSiteUrl, US_SEO_KEYWORDS } from '@/data/seo';
import { PuppyDetailClient } from '@/components/PuppyDetailClient';

export function generateStaticParams() {
  return PUPPIES.map((puppy) => ({ id: puppy.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const puppy = PUPPIES.find((p) => p.id === id);

  if (!puppy) {
    return {
      title: 'Puppy Not Found | Miniature Toy Poodle',
    };
  }

  const siteUrl = getSiteUrl();
  const pageTitle = `${puppy.name} — ${puppy.color} ${puppy.breed} for Sale USA`;

  return {
    title: pageTitle,
    description: `${puppy.name} is an AKC ${puppy.color} ${puppy.breed} puppy (${puppy.estAdultWeight} est. adult weight) available for $${puppy.price.toLocaleString()} USD with nationwide US delivery.`,
    keywords: [
      `${puppy.breed.toLowerCase()} for sale`,
      `${puppy.color.toLowerCase()} ${puppy.breed.toLowerCase()}`,
      ...US_SEO_KEYWORDS,
    ],
    alternates: {
      canonical: `/puppies/${puppy.id}`,
    },
    openGraph: {
      title: pageTitle,
      description: puppy.description,
      url: `${siteUrl}/puppies/${puppy.id}`,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: puppy.image,
          width: 1200,
          height: 900,
          alt: `${puppy.name} - ${puppy.color} ${puppy.breed} puppy`,
        },
      ],
    },
  };
}

export default async function PuppyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const puppy = PUPPIES.find((p) => p.id === id);

  if (!puppy) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${puppy.name} — AKC ${puppy.color} ${puppy.breed}`,
    image: `${siteUrl}${puppy.image}`,
    description: puppy.description,
    brand: {
      '@type': 'Brand',
      name: 'Miniature Toy Poodle',
    },
    offers: {
      '@type': 'Offer',
      url: `${siteUrl}/puppies/${puppy.id}`,
      priceCurrency: 'USD',
      price: puppy.price,
      availability:
        puppy.status === 'Available'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/LimitedAvailability',
      areaServed: {
        '@type': 'Country',
        name: 'US',
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <PuppyDetailClient puppy={puppy} />
    </>
  );
}
