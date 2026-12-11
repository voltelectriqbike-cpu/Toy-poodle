const PRODUCTION_SITE_URL = 'https://www.miniaturetoypoodle.com';

export function getSiteUrl(): string {
  const explicit = process.env.SITE_URL?.trim();
  if (explicit && /^https:\/\/(www\.)?miniaturetoypoodle\.com/i.test(explicit)) {
    return explicit.replace(/\/+$/, '');
  }
  return PRODUCTION_SITE_URL;
}

export const US_SEO_KEYWORDS: string[] = [
  'toy poodle for sale',
  'toy poodle dogs and puppies',
  'toy poodles',
  'toy poodle puppies',
  'toy poodles for sale',
  'mini poodle and toy poodle',
  'reputable toy poodle breeders',
  'toy poodles for sale near me',
  'black toy poodle',
  'toy poodle price',
  'toy poodles near me for sale',
  'miniature poodle for sale',
  'toy poodle breeders',
  'teacup toy poodle',
  'feeding toy poodles',
  'miniature poodles for sale near me',
  'dog food for miniature poodle',
  'miniature bernard poodle',
  'red toy poodle',
  'poodles toy poodles',
  'toy poodle food',
  'toy poodle puppy',
  'miniature poodles',
  'miniature poodles for sale',
  'miniature toy poodle',
  'toy poodle puppies for sale',
  'miniature poodle breeders',
  'toy poodle / miniature poodle',
  'toy poodles vs miniature vs standard',
  'toy poodle puppies auburn wa',
  'toy poodle breeder',
  'miniature/toy poodle',
  'miniature poodle buy',
  'buying a miniature poodle',
  'red miniature poodle',
  'buy miniature poodle puppy',
  'miniature poodle vs toy poodle',
  'AKC toy poodle puppies USA',
  'ethical miniature poodle breeder United States',
];

export interface BreedFaq {
  question: string;
  answer: string;
}

export const BREED_FAQS: BreedFaq[] = [
  {
    question: 'Toy Poodle vs. Miniature Poodle vs. Standard & Teacup: What is the difference?',
    answer:
      'When comparing Toy Poodles vs. Miniature vs. Standard Poodles, size and weight are the primary distinctions. A Teacup Toy Poodle typically matures under 4 lbs, a standard Toy Poodle matures at 4–6 lbs (under 10 inches tall), a Miniature Poodle matures at 10–15 lbs (10–15 inches tall), and a Standard Poodle exceeds 15 inches and 40+ lbs. Families comparing a Miniature Poodle vs. Toy Poodle—or even crossbreeds like a Miniature Bernard Poodle—often choose purebred AKC Toy or Miniature Poodles for predictable adult weight, non-shedding coats, and 14–18 year lifespans.',
  },
  {
    question: 'What is the typical Toy Poodle price and what is included when buying a Miniature Poodle?',
    answer:
      'Our Toy Poodle and Miniature Poodle price ranges from $700 to $900 USD per puppy across our available Red Toy Poodle, Apricot, and Chocolate litters. Every puppy reservation requires a $200 USD deposit and includes AKC registration papers, OFA & Embark DNA health-tested lineage, age-appropriate vaccinations, microchipping, a 10-year genetic health guarantee, and our starter nutrition kit.',
  },
  {
    question: 'Do you offer Toy Poodles and Miniature Poodles for sale near me across the USA (including Auburn, WA)?',
    answer:
      'Yes. Rooted in Lake St Louis, MO (6131 Ronald Reagan Dr, Lake St Louis, MO 63367), we serve families searching for reputable toy poodle breeders and miniature poodle breeders nationwide—whether you are looking for Toy Poodle puppies in Auburn, WA, Seattle, Austin, TX, Denver, CO, Charlotte, NC, or anywhere else across all 50 US states. Our dedicated flight nanny personally accompanies your puppy in-cabin to your nearest major US airport.',
  },
  {
    question: 'What is the best dog food for a Miniature Poodle and guide for feeding Toy Poodles?',
    answer:
      'Feeding Toy Poodles and Miniature Poodles requires nutrient-dense, small-kibble formulas rich in real animal protein, omega fatty acids for curly coat health, and balanced calcium. Toy Poodle puppies (8–16 weeks) eat 3–4 small measured meals per day to maintain healthy blood sugar, while adult Toy Poodle food portions average 1/4 to 1/2 cup daily and dog food for a Miniature Poodle averages 3/4 to 1.25 cups daily split into two meals. Every go-home kit includes a supply of our nursery-recommended small-breed food and a customized feeding schedule.',
  },
  {
    question: 'How do I safely buy a Miniature Poodle puppy or reserve a Red Toy Poodle online?',
    answer:
      'Buying a Miniature Poodle or Toy Poodle puppy safely starts with verifying OFA and Embark genetic clearances and speaking directly with reputable breeders. Browse our available Toy and Miniature Poodle dogs and puppies, message or call us directly for live nursery updates, and place a $200 USD reservation deposit via Apple Pay, Zelle, Credit Card, or Bank Transfer to hold your puppy.',
  },
];
