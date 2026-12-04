'use client';

import React, { useState } from 'react';
import { PUPPIES } from '@/data/puppies';
import { PuppyCard } from '@/components/PuppyCard';

export function PuppiesCatalogClient() {
  const [filterGender, setFilterGender] = useState<string>('All');
  const [filterBreed, setFilterBreed] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const filteredPuppies = PUPPIES.filter((p) => {
    if (filterGender !== 'All' && p.gender !== filterGender) return false;
    if (filterBreed !== 'All' && p.breed !== filterBreed) return false;
    if (filterStatus === 'Available' && p.status !== 'Available') return false;
    return true;
  });

  return (
    <div className="py-12 px-6 max-w-7xl mx-auto">
      <div className="mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C87D55] mb-2 block">
          AKC TOY &amp; MINIATURE POODLE BREEDERS · USA
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C2623] mb-3">
          Available Toy &amp; Miniature Poodles for Sale
        </h1>
        <p className="text-sm text-[#2C2623]/70 max-w-2xl">
          Browse health-tested Red Toy Poodles, Miniature Poodles, Phantom, and Cream puppies from Lake St Louis, MO. Backed by our 10-year genetic health guarantee with nationwide US delivery, including Auburn, WA, Denver, CO, and all 50 states.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-6 rounded-2xl border border-[#2C2623]/10 shadow-sm mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="text-xs font-semibold text-[#2C2623]/70 block mb-1">
              Breed Size
            </label>
            <select
              value={filterBreed}
              onChange={(e) => setFilterBreed(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl text-[#2C2623] focus:outline-none focus:border-[#C87D55]"
            >
              <option value="All">All Sizes</option>
              <option value="Toy Poodle">Toy Poodle (4-6 lbs)</option>
              <option value="Miniature Poodle">Miniature Poodle (12-15 lbs)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#2C2623]/70 block mb-1">Gender</label>
            <select
              value={filterGender}
              onChange={(e) => setFilterGender(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl text-[#2C2623] focus:outline-none focus:border-[#C87D55]"
            >
              <option value="All">All Genders</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#2C2623]/70 block mb-1">
              Availability
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl text-[#2C2623] focus:outline-none focus:border-[#C87D55]"
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available Now</option>
            </select>
          </div>
        </div>

        <div className="text-xs text-[#2C2623]/70">
          Showing <span className="font-bold text-[#2C2623]">{filteredPuppies.length}</span>{' '}
          adorable puppies
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPuppies.map((puppy) => (
          <PuppyCard key={puppy.id} puppy={puppy} />
        ))}
      </div>
    </div>
  );
}
