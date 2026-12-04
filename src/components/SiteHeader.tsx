'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, ShoppingBag, Sparkles, Truck } from 'lucide-react';
import { useStore } from './StoreContext';

export function SiteHeader() {
  const pathname = usePathname();
  const { cartItems, setCartDrawerOpen } = useStore();

  return (
    <>
      <aside
        aria-label="Announcement"
        className="bg-[#2C2623] text-[#FAF8F5] text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-4"
      >
        <span className="flex items-center gap-1.5">
          <Truck className="w-3.5 h-3.5 text-[#C87D55]" />
          Nationwide Flight Nanny Delivery Across All 50 US States
        </span>
        <span className="hidden md:inline" aria-hidden="true">
          ·
        </span>
        <span className="hidden md:flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-[#6B8E78]" />
          10-Year Genetic Health Guarantee &amp; OFA Certified
        </span>
      </aside>

      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#2C2623]/10 px-6 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          <Link href="/" className="text-left group flex items-center gap-2 focus:outline-none">
            <div className="w-10 h-10 rounded-full bg-[#C87D55]/10 flex items-center justify-center text-[#C87D55] group-hover:bg-[#C87D55] group-hover:text-white transition-colors">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-[#2C2623] whitespace-nowrap block font-serif">
                Miniature Toy Poodle
              </span>
              <span className="text-[10px] tracking-widest uppercase text-[#C87D55] font-semibold block">
                Toy Poodle for Sale · USA
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#2C2623]/80">
            <Link
              href="/"
              className={`hover:text-[#C87D55] transition-colors whitespace-nowrap shrink-0 ${
                pathname === '/' ? 'text-[#C87D55] font-semibold' : ''
              }`}
            >
              Home
            </Link>
            <Link
              href="/puppies"
              className={`hover:text-[#C87D55] transition-colors whitespace-nowrap shrink-0 ${
                pathname.startsWith('/puppies') ? 'text-[#C87D55] font-semibold' : ''
              }`}
            >
              Available Puppies
            </Link>
            <Link
              href="/#health"
              className="hover:text-[#C87D55] transition-colors whitespace-nowrap shrink-0"
            >
              Health &amp; Parents
            </Link>
            <Link
              href="/#process"
              className="hover:text-[#C87D55] transition-colors whitespace-nowrap shrink-0"
            >
              Delivery &amp; Process
            </Link>
            <Link
              href="/#reviews"
              className="hover:text-[#C87D55] transition-colors whitespace-nowrap shrink-0"
            >
              Reviews
            </Link>
            <Link
              href="/#contact"
              className="hover:text-[#C87D55] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={() => setCartDrawerOpen(true)}
              className="relative p-2.5 rounded-full bg-[#2C2623]/5 hover:bg-[#2C2623]/10 text-[#2C2623] transition-colors cursor-pointer"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#C87D55] text-white text-xs font-bold flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>

            <Link
              href="/puppies"
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#C87D55] rounded-full hover:bg-[#b06a44] transition-all shadow-sm whitespace-nowrap shrink-0"
            >
              Reserve Puppy ($500)
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
