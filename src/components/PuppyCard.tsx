'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Puppy } from '@/data/puppies';
import { useStore } from './StoreContext';

export function PuppyCard({ puppy }: { puppy: Puppy }) {
  const { openInquiryModal } = useStore();

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-[#2C2623]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F3EEE6]">
        <Link href={`/puppies/${puppy.id}`} className="block w-full h-full">
          <Image
            src={puppy.image}
            alt={`${puppy.name} — ${puppy.color} ${puppy.breed} puppy for sale`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        <div className="absolute top-3 left-3 flex gap-2">
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
              puppy.status === 'Available'
                ? 'bg-[#6B8E78] text-white'
                : 'bg-[#2C2623] text-white'
            }`}
          >
            {puppy.status}
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm text-[#2C2623]">
            {puppy.tag}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-start justify-between mb-2">
          <div>
            <Link href={`/puppies/${puppy.id}`} className="hover:text-[#C87D55] transition-colors">
              <h3 className="text-xl font-serif font-bold text-[#2C2623]">{puppy.name}</h3>
            </Link>
            <p className="text-xs text-[#2C2623]/70">
              {puppy.breed} · {puppy.gender} · {puppy.color}
            </p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-[#C87D55] tabular-nums">
              ${puppy.price.toLocaleString()}
            </p>
            <p className="text-[10px] text-[#2C2623]/60 tabular-nums">
              Deposit: ${puppy.deposit}
            </p>
          </div>
        </div>

        <div className="py-4 my-2 border-y border-[#2C2623]/10 grid grid-cols-2 gap-2 text-xs text-[#2C2623]/80">
          <div>
            Age: <span className="font-semibold tabular-nums">{puppy.ageWeeks} weeks</span>
          </div>
          <div>
            Adult Est: <span className="font-semibold tabular-nums">{puppy.estAdultWeight}</span>
          </div>
          <div>
            Current Wt: <span className="font-semibold tabular-nums">{puppy.currentWeight}</span>
          </div>
          <div>
            Registry: <span className="font-semibold">AKC Registered</span>
          </div>
        </div>

        <p className="text-xs text-[#2C2623]/70 line-clamp-2 mb-6">{puppy.description}</p>

        <div className="mt-auto grid grid-cols-2 gap-3 relative z-10">
          <Link
            href={`/puppies/${puppy.id}`}
            aria-label={`View ${puppy.name} ${puppy.breed} profile`}
            className="w-full py-2.5 rounded-xl border border-[#2C2623]/20 text-[#2C2623] text-xs font-semibold hover:bg-[#2C2623]/5 transition-colors text-center"
          >
            View Profile
          </Link>
          <button
            type="button"
            onClick={() => openInquiryModal(puppy)}
            className="w-full py-2.5 rounded-xl bg-[#C87D55] text-white text-xs font-semibold hover:bg-[#b06a44] transition-colors shadow-sm cursor-pointer"
          >
            Inquire Now
          </button>
        </div>
      </div>
    </div>
  );
}
