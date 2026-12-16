import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  MapPin,
  Shield,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { PUPPIES, TESTIMONIALS } from '@/data/puppies';
import { BREED_FAQS, getSiteUrl } from '@/data/seo';
import { PuppyCard } from '@/components/PuppyCard';
import { SpotlightActions } from '@/components/SpotlightActions';
import { ContactSection } from '@/components/ContactSection';

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const homeStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: BREED_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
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
            item: siteUrl,
          },
        ],
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, '\\u003c'),
        }}
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[calc(100svh-104px)] lg:h-[calc(100svh-104px)] flex items-center py-8 px-6 bg-[#2C2623]">
        <Image
          src="/images/hero_cover.jpg"
          alt="Toy Poodle for sale in the USA — three apricot Toy Poodle puppies in a woven basket"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1E1916]/90 via-[#1E1916]/60 to-[#1E1916]/15"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="max-w-xl space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E39A72]">
              <CheckCircle2 className="w-4 h-4 text-[#6B8E78]" />
              <span>AKC Toy Poodle for Sale · OFA &amp; Embark DNA Tested</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-serif font-bold text-white tracking-tight leading-[1.12] [text-wrap:balance]">
              Toy Poodle for Sale,{' '}
              <span className="text-[#E39A72] italic">
                Bred for Exceptional Health &amp; Heart.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#FAF8F5]/90 leading-relaxed">
              Discover ethical AKC Toy and Miniature Poodle puppies for sale across the USA. Raised with Early Neurological Stimulation (ENS) in our family home, backed by a 10-year genetic health guarantee and white-glove flight nanny delivery to all 50 states.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/puppies"
                className="px-7 py-3.5 rounded-full bg-[#C87D55] text-white font-semibold text-sm hover:bg-[#b06a44] transition-all shadow-md flex items-center gap-2 whitespace-nowrap"
              >
                View Toy Poodles for Sale <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#process"
                className="px-7 py-3.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 text-white font-semibold text-sm hover:bg-white/25 transition-all flex items-center gap-2 whitespace-nowrap"
              >
                How Reservation Works
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-5 border-t border-white/20">
              <div>
                <p className="text-xl sm:text-2xl font-serif font-bold text-white tabular-nums">
                  10 Years
                </p>
                <p className="text-xs text-[#FAF8F5]/80">Genetic Health Guarantee</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-serif font-bold text-white tabular-nums">
                  50 States
                </p>
                <p className="text-xs text-[#FAF8F5]/80">Flight Nanny Delivery</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-serif font-bold text-white tabular-nums">
                  100%
                </p>
                <p className="text-xs text-[#FAF8F5]/80">OFA &amp; Embark Clear</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Available Puppies Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C87D55] mb-2 block">
              CURRENT AVAILABLE LITTERS
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C2623]">
              Toy Poodle Dogs and Puppies
            </h2>
            <p className="text-sm text-[#2C2623]/75 mt-2 max-w-2xl">
              Explore health-tested{' '}
              <Link href="/puppies" className="text-[#C87D55] font-semibold hover:underline">
                toy poodles for sale
              </Link>{' '}
              alongside our{' '}
              <Link href="/puppies/poodle-02" className="text-[#C87D55] font-semibold hover:underline">
                mini poodle and toy poodle
              </Link>{' '}
              companions—including rich red, apricot, cream, and{' '}
              <Link href="/puppies/poodle-03" className="text-[#C87D55] font-semibold hover:underline">
                black toy poodle
              </Link>{' '}
              bloodlines.
            </p>
          </div>
          <Link
            href="/puppies"
            className="mt-2 md:mt-0 text-sm font-semibold text-[#C87D55] hover:underline flex items-center gap-1 shrink-0"
          >
            View All Toy Poodle Puppies <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PUPPIES.slice(0, 3).map((puppy) => (
            <PuppyCard key={puppy.id} puppy={puppy} />
          ))}
        </div>
      </section>

      {/* Featured Litter Spotlight */}
      <section className="py-16 px-6 bg-white border-t border-[#2C2623]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden bg-white border border-[#2C2623]/10 p-4 sm:p-6 shadow-sm">
              <Image
                src="/images/featured_poodle.webp"
                alt="Three mahogany red Toy Poodle littermates posing with a woven basket"
                width={900}
                height={620}
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C87D55] mb-2 block">
                AUTUMN NURSERY SPOTLIGHT · AKC TOY POODLE LITTER
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C2623] [text-wrap:balance]">
                The Mahogany Velvet Trio
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#2C2623]/80 leading-relaxed">
              Born October 1, 2026 from champion bloodlines (Dam: Ch. Amber Blossom · Sire: Red Velvet Prince), these three deep-red Toy Poodle littermates feature dense, non-shedding hypoallergenic curls and deeply affectionate, people-oriented temperaments.
            </p>

            <div className="grid grid-cols-2 gap-4 py-5 border-y border-[#2C2623]/10 text-xs">
              <div>
                <span className="text-[#2C2623]/60 block">Estimated Adult Weight</span>
                <span className="text-sm font-bold text-[#2C2623] tabular-nums">
                  4.5 – 6.0 lbs
                </span>
              </div>
              <div>
                <span className="text-[#2C2623]/60 block">Current Age &amp; Readiness</span>
                <span className="text-sm font-bold text-[#2C2623] tabular-nums">
                  9 Weeks · Ready Now
                </span>
              </div>
              <div>
                <span className="text-[#2C2623]/60 block">Genetic &amp; Vet Screening</span>
                <span className="text-sm font-bold text-[#6B8E78]">OFA &amp; Embark Clear</span>
              </div>
              <div>
                <span className="text-[#2C2623]/60 block">Puppy Price</span>
                <span className="text-sm font-bold text-[#C87D55] tabular-nums">$700 USD</span>
              </div>
            </div>

            <ul className="space-y-2 text-xs text-[#2C2623]/80">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#6B8E78] shrink-0" />
                Daily Early Neurological Stimulation (ENS) &amp; gentle grooming desensitization
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#6B8E78] shrink-0" />
                Includes AKC registration, microchip, health certificate &amp; go-home travel kit
              </li>
            </ul>

            <SpotlightActions puppy={PUPPIES[0]} />
          </div>
        </div>
      </section>

      {/* Why Choose Us Trust Pillars */}
      <section id="health" className="py-20 px-6 bg-[#F3EEE6]/60 border-y border-[#2C2623]/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C87D55] mb-2 block">
              THE GOLD STANDARD IN BREEDING
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C2623]">
              Why Families Across America Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-[#2C2623]/10 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#6B8E78]/10 text-[#6B8E78] flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#2C2623]">
                10-Year Genetic Health Warranty
              </h3>
              <p className="text-sm text-[#2C2623]/70 leading-relaxed">
                Every puppy is backed by our comprehensive 10-year genetic health guarantee covering patellas, heart, eyes (PRA-prcd clear), and von Willebrand&apos;s disease.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-[#2C2623]/10 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#C87D55]/10 text-[#C87D55] flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#2C2623]">
                Early Neurological Stimulation
              </h3>
              <p className="text-sm text-[#2C2623]/70 leading-relaxed">
                We utilize ENS and ESI protocols from days 3 to 16, resulting in puppies with superior cardiovascular performance, stress tolerance, and trainability.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-[#2C2623]/10 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#6B8E78]/10 text-[#6B8E78] flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#2C2623]">
                Nationwide Flight Nanny Delivery
              </h3>
              <p className="text-sm text-[#2C2623]/70 leading-relaxed">
                We personally fly with your puppy in cabin to any major airport across all 50 US states, ensuring your baby never travels alone in cargo.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-[#2C2623]/10 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#C87D55]/10 text-[#C87D55] flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#2C2623]">
                AKC Champion Bloodlines
              </h3>
              <p className="text-sm text-[#2C2623]/70 leading-relaxed">
                Our dams and sires originate from elite international champion conformation and agility lines with gentle, human-loving temperaments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation Process Timeline */}
      <section id="process" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C87D55] mb-2 block">
            SIMPLE &amp; TRANSPARENT ADOPTION
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C2623]">
            How Our Reservation Process Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              step: '01',
              title: 'Browse & Inquire',
              desc: 'Explore available puppies, review health clearances, and submit our inquiry form with any questions.',
            },
            {
              step: '02',
              title: 'Video Meet & Greet',
              desc: 'Schedule a live FaceTime or Zoom call to see your puppy interacting and playing.',
            },
            {
              step: '03',
              title: 'Confirm Your Adoption',
              desc: 'Submit your inquiry form and coordinate payment and delivery details via Apple Pay, Zelle, Credit Card, or Bank Transfer.',
            },
            {
              step: '04',
              title: 'Puppy Homecoming',
              desc: 'Receive your puppy via flight nanny or pickup with complete go-home care kit.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white p-6 rounded-2xl border border-[#2C2623]/10 relative"
            >
              <span className="text-3xl font-serif font-bold text-[#C87D55]/40 block mb-4">
                {item.step}
              </span>
              <h3 className="text-lg font-bold text-[#2C2623] mb-2">{item.title}</h3>
              <p className="text-xs text-[#2C2623]/70 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-20 px-6 bg-[#2C2623] text-[#FAF8F5]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C87D55] mb-2 block">
              VERIFIED US BUYER REVIEWS
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              Loved by Families Across the United States
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-[#38312E] p-8 rounded-2xl border border-white/10 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex text-[#C87D55] gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#FAF8F5]/90 italic leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-white">{t.name}</p>
                    <p className="text-xs text-[#FAF8F5]/60 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#C87D55]" /> {t.location}
                    </p>
                  </div>
                  <span className="text-[10px] bg-white/10 px-2.5 py-1 rounded-full text-[#FAF8F5]/80">
                    {t.puppy}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USA Buyer, Breed Size & Nutrition Guide (FAQ) */}
      <section id="guide" className="py-20 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C87D55] mb-2 block">
            USA BREED &amp; CARE GUIDE
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C2623]">
            Toy &amp; Miniature Poodle Buyer FAQ
          </h2>
          <p className="text-sm text-[#2C2623]/70 mt-3 max-w-2xl mx-auto">
            Essential guidance on Toy Poodle vs. Miniature vs. Standard sizes, pricing, nutrition, and nationwide US delivery.
          </p>
        </div>

        <div className="divide-y divide-[#2C2623]/10 border-y border-[#2C2623]/10">
          {BREED_FAQS.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-serif font-bold text-base sm:text-lg text-[#2C2623] hover:text-[#C87D55] transition-colors">
                <span>{faq.question}</span>
                <ChevronRight className="w-4 h-4 shrink-0 text-[#C87D55] transition-transform duration-200 group-open:rotate-90" />
              </summary>
              <p className="mt-3 text-sm text-[#2C2623]/80 leading-relaxed pr-6">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <ContactSection />

      {/* Inbound & Outbound Link Directory for US Search Indexing */}
      <section className="py-14 px-6 bg-white border-t border-[#2C2623]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C87D55] block">
              BROWSE BY PUPPY &amp; GUIDE
            </span>
            <h3 className="text-2xl font-serif font-bold text-[#2C2623]">
              Explore Toy Poodles Across the USA
            </h3>
            <p className="text-xs text-[#2C2623]/70 leading-relaxed">
              Quickly navigate to available litters, pricing details, and breed standards from reputable toy poodle breeders serving families nationwide.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-2">
              <li>
                <Link href="/puppies" className="text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline">
                  Toy Poodle for Sale (All Litters)
                </Link>
              </li>
              <li>
                <Link href="/puppies" className="text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline">
                  Toy Poodles Near Me for Sale
                </Link>
              </li>
              <li>
                <Link href="/puppies/poodle-01" className="text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline">
                  Red Toy Poodle Puppies
                </Link>
              </li>
              <li>
                <Link href="/puppies/poodle-03" className="text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline">
                  Chocolate Toy Poodle (Zilla)
                </Link>
              </li>
              <li>
                <Link href="/puppies/poodle-02" className="text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline">
                  Mini Poodle and Toy Poodle
                </Link>
              </li>
              <li>
                <Link href="/#guide" className="text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline">
                  Toy Poodle Price &amp; Buyer FAQ
                </Link>
              </li>
              <li>
                <Link href="/#health" className="text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline">
                  Reputable Toy Poodle Breeders
                </Link>
              </li>
              <li>
                <Link href="/#process" className="text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline">
                  Toy Poodles for Sale Near Me (50 States)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6B8E78] block">
              OFFICIAL US CANINE AUTHORITIES
            </span>
            <h3 className="text-2xl font-serif font-bold text-[#2C2623]">
              Accredited Breed &amp; Health Organizations
            </h3>
            <p className="text-xs text-[#2C2623]/70 leading-relaxed">
              Verify official Toy Poodle standards, OFA genetic clearances, DNA testing labs, and USDA nationwide travel regulations.
            </p>
            <ul className="space-y-2.5 text-xs pt-2">
              <li>
                <a
                  href="https://www.akc.org/dog-breeds/poodle-toy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline"
                >
                  American Kennel Club (AKC) — Toy Poodle Breed Standard
                  <ExternalLink className="w-3 h-3 text-[#C87D55]" />
                </a>
              </li>
              <li>
                <a
                  href="https://ofa.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline"
                >
                  Orthopedic Foundation for Animals (OFA) — Health Registry
                  <ExternalLink className="w-3 h-3 text-[#C87D55]" />
                </a>
              </li>
              <li>
                <a
                  href="https://poodleclubofamerica.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline"
                >
                  Poodle Club of America (PCA) — Ethics &amp; Genetics
                  <ExternalLink className="w-3 h-3 text-[#C87D55]" />
                </a>
              </li>
              <li>
                <a
                  href="https://embarkvet.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline"
                >
                  Embark Veterinary — Canine DNA Health Testing
                  <ExternalLink className="w-3 h-3 text-[#C87D55]" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.aphis.usda.gov/pet-travel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#2C2623] hover:text-[#C87D55] font-medium hover:underline"
                >
                  USDA APHIS — US Domestic Pet Travel Guidelines
                  <ExternalLink className="w-3 h-3 text-[#C87D55]" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
