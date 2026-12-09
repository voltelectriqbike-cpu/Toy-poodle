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
      title: 'Puppy Not Found',
      robots: { index: false, follow: true },
    };
  }

  const siteUrl = getSiteUrl();
  const pageTitle = `${puppy.name} — ${puppy.breed} ($${puppy.price})`;
  const pageDescription = `${puppy.name} is an AKC ${puppy.color} ${puppy.breed} puppy (${puppy.estAdultWeight}) for $${puppy.price} USD ($${puppy.deposit} deposit) with 50-state US delivery.`;
  const canonicalUrl = `${siteUrl}/puppies/${puppy.id}`;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      `${puppy.breed.toLowerCase()} for sale`,
      `${puppy.color.toLowerCase()} ${puppy.breed.toLowerCase()}`,
      ...US_SEO_KEYWORDS,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${pageTitle} | Miniature Toy Poodle`,
      description: pageDescription,
      url: canonicalUrl,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: puppy.image,
          width: 1200,
          height: 900,
          alt: `${puppy.name} — ${puppy.color} ${puppy.breed} puppy for sale in the USA`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${pageTitle} | Miniature Toy Poodle`,
      description: pageDescription,
      images: [puppy.image],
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
  const detailGraphJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: `${puppy.name} — AKC ${puppy.color} ${puppy.breed}`,
        sku: puppy.id,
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
          priceValidUntil: '2027-12-31',
          itemCondition: 'https://schema.org/NewCondition',
          availability:
            puppy.status === 'Available'
              ? 'https://schema.org/InStock'
              : 'https://schema.org/LimitedAvailability',
          seller: {
            '@id': `${siteUrl}/#organization`,
          },
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingDestination: {
              '@type': 'DefinedRegion',
              addressCountry: 'US',
            },
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Available Puppies',
            item: `${siteUrl}/puppies`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: puppy.name,
            item: `${siteUrl}/puppies/${puppy.id}`,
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
          __html: JSON.stringify(detailGraphJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <PuppyDetailClient puppy={puppy} />
    </>
  );
}
