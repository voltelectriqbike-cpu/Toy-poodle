'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageSquare, Phone, Play, X } from 'lucide-react';
import type { Puppy } from '@/data/puppies';
import { useStore } from './StoreContext';

export function PuppyDetailClient({ puppy }: { puppy: Puppy }) {
  const { addToCart, openInquiryModal } = useStore();
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <div className="py-12 px-6 max-w-7xl mx-auto">
      <Link
        href="/puppies"
        className="text-xs font-semibold text-[#C87D55] mb-6 inline-flex items-center gap-1 hover:underline"
      >
        ← Back to Available Puppies
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Gallery & Video Tour */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl overflow-hidden bg-white border border-[#2C2623]/10 shadow-lg aspect-[4/3] relative">
            <Image
              src={puppy.image}
              alt={puppy.name}
              fill
              priority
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

          <div className="bg-[#2C2623] text-[#FAF8F5] p-6 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#C87D55] text-white flex items-center justify-center shrink-0">
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-white">Watch Live Video Tour</h4>
                <p className="text-xs text-[#FAF8F5]/70">
                  See {puppy.name} playing and interacting in our nursery.
                </p>
              </div>
            </div>
            <button
              onClick={() => setVideoModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-white text-[#2C2623] text-xs font-semibold hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            >
              Play Video
            </button>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-[#2C2623]/10 shadow-sm space-y-6">
            <h3 className="text-xl font-serif font-bold text-[#2C2623]">
              Puppy Overview &amp; Pedigree
            </h3>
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

            <div className="space-y-3">
              <button
                onClick={() => addToCart(puppy)}
                className="w-full py-4 rounded-full bg-[#C87D55] text-white font-semibold text-sm hover:bg-[#b06a44] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                Reserve with $500 Deposit <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => openInquiryModal(puppy)}
                className="w-full py-3 rounded-full bg-white border border-[#2C2623]/20 text-[#2C2623] font-semibold text-xs hover:bg-[#FAF8F5] transition-colors cursor-pointer"
              >
                Ask About {puppy.name}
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

      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setVideoModalOpen(false)}
          />
          <div className="bg-[#2C2623] text-white rounded-2xl max-w-lg w-full p-8 relative z-10 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-serif font-bold">
                Nursery Video Preview · {puppy.name}
              </h3>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 cursor-pointer"
                aria-label="Close Video Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-[#FAF8F5]/80 leading-relaxed">
              Live FaceTime &amp; Zoom nursery tours are scheduled directly with our breeding team so you can see {puppy.name} interacting live in real time.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="sms:+16608518508"
                className="px-5 py-2.5 rounded-full bg-[#C87D55] text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Message
              </a>
              <a
                href="tel:+16608518508"
                className="px-5 py-2.5 rounded-full bg-white text-[#2C2623] text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#C87D55]" />
                Direct Call
              </a>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="px-5 py-2.5 rounded-full border border-white/20 text-white text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
