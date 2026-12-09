'use client';

import Link from 'next/link';
import type { Puppy } from '@/data/puppies';
import { useStore } from './StoreContext';

export function SpotlightActions({ puppy }: { puppy: Puppy }) {
  const { openInquiryModal } = useStore();

  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <Link
        href={`/puppies/${puppy.id}`}
        className="px-6 py-3 rounded-full bg-[#C87D55] text-white text-xs font-semibold hover:bg-[#b06a44] transition-colors shadow-sm whitespace-nowrap"
      >
        Explore Litter Profile
      </Link>
      <button
        type="button"
        onClick={() => openInquiryModal(puppy)}
        className="px-6 py-3 rounded-full bg-[#2C2623] text-white text-xs font-semibold hover:bg-[#3d3430] transition-colors whitespace-nowrap cursor-pointer"
      >
        Inquire Now
      </button>
    </div>
  );
}
