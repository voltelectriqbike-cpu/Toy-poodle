import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description:
    'The requested puppy profile or page could not be found. Browse our available AKC Toy and Miniature Poodle puppies for sale in the USA.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="py-24 px-6 max-w-2xl mx-auto text-center space-y-5">
      <span className="text-xs font-bold uppercase tracking-widest text-[#C87D55] block">
        404 · Page Not Found
      </span>
      <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C2623]">
        We Could Not Find That Page
      </h1>
      <p className="text-sm text-[#2C2623]/75 leading-relaxed">
        The puppy listing or page you requested may have moved. Explore our currently available Toy Poodle and Miniature Poodle puppies below.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <Link
          href="/puppies"
          className="px-6 py-3 rounded-full bg-[#C87D55] text-white text-xs font-semibold hover:bg-[#b06a44] transition-colors"
        >
          Browse Available Puppies
        </Link>
        <Link
          href="/"
          className="px-6 py-3 rounded-full border border-[#2C2623]/20 text-[#2C2623] text-xs font-semibold hover:bg-white transition-colors"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
