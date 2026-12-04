import Link from 'next/link';
import { MessageSquare, Phone } from 'lucide-react';
import type { Puppy } from '@/data/puppies';

export function SpotlightActions({ puppy }: { puppy: Puppy }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <Link
        href={`/puppies/${puppy.id}`}
        className="px-6 py-3 rounded-full bg-[#C87D55] text-white text-xs font-semibold hover:bg-[#b06a44] transition-colors shadow-sm whitespace-nowrap"
      >
        Explore Litter Profile
      </Link>
      <a
        href="sms:+16608518508"
        className="px-5 py-3 rounded-full border border-[#2C2623]/20 text-[#2C2623] text-xs font-semibold hover:bg-[#FAF8F5] transition-colors whitespace-nowrap inline-flex items-center gap-1.5"
      >
        <MessageSquare className="w-3.5 h-3.5 text-[#C87D55]" />
        Message
      </a>
      <a
        href="tel:+16608518508"
        className="px-5 py-3 rounded-full bg-[#2C2623] text-white text-xs font-semibold hover:bg-[#3d3430] transition-colors whitespace-nowrap inline-flex items-center gap-1.5"
      >
        <Phone className="w-3.5 h-3.5 text-[#C87D55]" />
        Direct Call
      </a>
    </div>
  );
}
