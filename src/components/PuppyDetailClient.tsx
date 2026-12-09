'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Puppy } from '@/data/puppies';
import { useStore } from './StoreContext';

export function PuppyDetailClient({ puppy }: { puppy: Puppy }) {
  const { openInquiryModal } = useStore();

  return (
    <div className="py-12 px-6 max-w-7xl mx-auto">
      <nav
        aria-label="Breadcrumb"
        className="text-xs text-[#2C2623]/60 mb-6 flex items-center gap-1.5"
      >
        <Link href="/" className="hover:text-[#C87D55] transition-colors">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/puppies" className="text-[#C87D55] font-semibold hover:underline">
          Available Puppies
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#2C2623] font-medium" aria-current="page">
          {puppy.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Gallery & Pedigree */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl overflow-hidden bg-white border border-[#2C2623]/10 shadow-lg aspect-[4/3] relative">
            <Image
              src={puppy.image}
              alt={`${puppy.name} — ${puppy.color} ${puppy.breed} puppy for sale in the USA`}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
            <div className="absolute top-4 left-4">
              <span
                className={`px-3 py-1.5 rounded-full text-xs font-semibold text-white ${
                  puppy.status === 'Available' ? 'bg-[#6B8E78]' : 'bg-[#2C2623]'
                }`}
              >
                {puppy.status}
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-[#2C2623]/10 shadow-sm space-y-6">
            <h2 className="text-xl font-serif font-bold text-[#2C2623]">
              Puppy Overview &amp; Pedigree
            </h2>
            <p className="text-sm text-[#2C2623]/80 leading-relaxed">{puppy.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#2C2623]/10">
              <div>
                <p className="text-xs font-semibold text-[#2C2623]/60 uppercase">Dam (Mother)</p>
                <p className="text-sm font-bold text-[#2C2623] mt-0.5">{puppy.dam}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#2C2623]/60 uppercase">Sire (Father)</p>
                <p className="text-sm font-bold text-[#2C2623] mt-0.5">{puppy.sire}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#2C2623]/10">
              <p className="text-xs font-semibold text-[#2C2623]/60 uppercase mb-3">
                Temperament Traits
              </p>
              <div className="flex flex-wrap gap-2">
                {puppy.temperament.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#2C2623]/10 text-xs font-medium text-[#2C2623]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Vital Stats & Reservation Deposit Box */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-8 border border-[#2C2623]/10 shadow-lg space-y-6 sticky top-24">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C87D55] mb-1 block">
                {puppy.breed}
              </span>
              <h1 className="text-3xl font-serif font-bold text-[#2C2623]">{puppy.name}</h1>
              <p className="text-sm text-[#2C2623]/70 mt-1">
                {puppy.color} · Born {puppy.dob}
              </p>
            </div>

            <div className="py-4 border-y border-[#2C2623]/10 grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[#2C2623]/60 block">Age</span>
                <span className="text-sm font-bold text-[#2C2623] tabular-nums">
                  {puppy.ageWeeks} weeks
                </span>
              </div>
              <div>
                <span className="text-[#2C2623]/60 block">Current Weight</span>
                <span className="text-sm font-bold text-[#2C2623] tabular-nums">
                  {puppy.currentWeight}
                </span>
              </div>
              <div>
                <span className="text-[#2C2623]/60 block">Est. Adult Weight</span>
                <span className="text-sm font-bold text-[#2C2623] tabular-nums">
                  {puppy.estAdultWeight}
                </span>
              </div>
              <div>
                <span className="text-[#2C2623]/60 block">AKC Registration</span>
                <span className="text-sm font-bold text-[#2C2623]">Included</span>
              </div>
            </div>

            <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#2C2623]/10 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#2C2623]/70">Full Puppy Value</span>
                <span className="text-xl font-bold text-[#2C2623] tabular-nums">
                  ${puppy.price.toLocaleString()} USD
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-[#2C2623]/10">
                <span className="text-xs text-[#C87D55] font-semibold">
                  Reservation Deposit
                </span>
                <span className="text-lg font-bold text-[#C87D55] tabular-nums">
                  ${puppy.deposit} USD
                </span>
              </div>
            </div>

            <div className="space-y-3 relative z-10">
              <button
                type="button"
                onClick={() => openInquiryModal(puppy)}
                className="w-full py-4 rounded-full bg-[#C87D55] text-white font-semibold text-sm hover:bg-[#b06a44] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                Inquire About {puppy.name} <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#2C2623]/10 text-xs text-[#2C2623]/70">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#6B8E78]" /> Vet Health Certificate &amp;
                Vaccinations Up to Date
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#6B8E78]" /> Microchipped with Lifetime
                Registry
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#6B8E78]" /> Go-Home Starter Kit (Food,
                Blanket, Toys)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
