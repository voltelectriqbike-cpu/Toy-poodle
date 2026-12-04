'use client';

import React, { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from './StoreContext';

export function SiteFooter() {
  const { openInquiryModal } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;
    setErrorMsg('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErrorMsg(
          data.error ||
            'Unable to subscribe right now. Email adopt@miniaturetoypoodle.com directly.'
        );
        return;
      }

      setSubscribed(true);
      setEmail('');
    } catch {
      setErrorMsg(
        'Network error. Please try again or email adopt@miniaturetoypoodle.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#2C2623] text-[#FAF8F5] pt-16 pb-12 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10">
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-lg text-white">Miniature Toy Poodle</h3>
          <p className="text-xs text-[#FAF8F5]/70 leading-relaxed">
            Ethical preservation breeders of champion-line Toy and Miniature Poodles. Proudly serving families across all 50 US states with 10-year genetic health guarantees.
          </p>
        </div>

        <div className="space-y-3 text-xs">
          <h4 className="font-bold text-white uppercase tracking-wider">US Legal &amp; Contracts</h4>
          <ul className="space-y-2 text-[#FAF8F5]/70">
            <li>
              <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-white">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-white">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#health-guarantee" onClick={(e) => e.preventDefault()} className="hover:text-white">
                10-Year Health Guarantee Contract
              </a>
            </li>
            <li>
              <a href="#purchase-agreement" onClick={(e) => e.preventDefault()} className="hover:text-white">
                Puppy Purchase Agreement
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-3 text-xs">
          <h4 className="font-bold text-white uppercase tracking-wider">Contact &amp; Delivery</h4>
          <p className="text-[#FAF8F5]/70 flex items-start gap-1.5 leading-relaxed">
            <MapPin className="w-3.5 h-3.5 text-[#C87D55] shrink-0 mt-0.5" />
            <span>6131 Ronald Reagan Dr, Lake St Louis, MO 63367, United States</span>
          </p>
          <div className="text-[#FAF8F5]/70 flex items-start gap-1.5 leading-relaxed">
            <Phone className="w-3.5 h-3.5 text-[#C87D55] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <div>
                <a href="tel:+16608518508" className="hover:text-white transition-colors">
                  (660) 851-8508
                </a>{' '}
                <span className="text-[#FAF8F5]/50">(Calls &amp; Messages only)</span>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <a href="sms:+16608518508" className="text-[#E39A72] hover:underline">
                  Message
                </a>
                <span className="text-[#FAF8F5]/30">·</span>
                <a href="tel:+16608518508" className="text-[#E39A72] hover:underline">
                  Direct Call
                </a>
              </div>
            </div>
          </div>
          <p className="text-[#FAF8F5]/70 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-[#C87D55] shrink-0" />{' '}
            <a
              href="mailto:adopt@miniaturetoypoodle.com"
              className="hover:text-white transition-colors"
            >
              adopt@miniaturetoypoodle.com
            </a>
          </p>
          <button
            type="button"
            onClick={() => openInquiryModal(null)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition-colors cursor-pointer mt-1"
          >
            Send Contact Message
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <h4 className="font-bold text-white uppercase tracking-wider">Upcoming Litters</h4>
          <p className="text-[#FAF8F5]/70">
            Subscribe for early notification when new Toy &amp; Miniature litters are born.
          </p>
          {subscribed ? (
            <p className="text-xs font-semibold text-[#6B8E78]">
              Subscribed! You will receive early litter alerts from adopt@miniaturetoypoodle.com.
            </p>
          ) : (
            <div className="space-y-2">
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  disabled={submitting}
                  className="bg-white/10 px-3 py-2 rounded-lg text-white text-xs w-full focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#C87D55] text-white px-4 py-2 rounded-lg font-semibold cursor-pointer disabled:opacity-60 whitespace-nowrap"
                >
                  {submitting ? 'Joining...' : 'Join'}
                </button>
              </form>
              {errorMsg && (
                <p className="text-[11px] text-amber-300 leading-snug">{errorMsg}</p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#FAF8F5]/55">
        <p>© 2026 Miniature Toy Poodle (miniaturetoypoodle.com). All rights reserved.</p>
        <p>AKC Inspected &amp; Certified Ethical Breeder</p>
      </div>
    </footer>
  );
}
