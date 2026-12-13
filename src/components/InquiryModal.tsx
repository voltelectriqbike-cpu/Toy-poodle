'use client';

import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { PUPPIES, US_STATES } from '@/data/puppies';
import { useStore } from './StoreContext';

const INQUIRY_TOPICS = [
  'Puppy Availability & General Info',
  'Reserve with $200 Deposit',
  'Flight Nanny Delivery Quote',
  'In-Person Pickup (Lake St Louis, MO)',
] as const;

export function InquiryModal() {
  const { inquiryModalOpen, setInquiryModalOpen, inquiryPuppy } = useStore();
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [formState, setFormState] = useState({
    puppyId: '',
    name: '',
    email: '',
    phone: '',
    city: '',
    state: 'MO',
    inquiryType: INQUIRY_TOPICS[0] as string,
    message: '',
  });

  useEffect(() => {
    if (inquiryModalOpen) {
      setInquirySubmitted(false);
      setErrorMsg('');
      setFormState((prev) => ({
        ...prev,
        puppyId: inquiryPuppy?.id ?? '',
        message: inquiryPuppy
          ? `Hi, I am interested in ${inquiryPuppy.name} (${inquiryPuppy.breed}) and would like more details about availability and bringing them home.`
          : '',
      }));
    }
  }, [inquiryModalOpen, inquiryPuppy]);

  if (!inquiryModalOpen) return null;

  const selectedPuppy =
    PUPPIES.find((p) => p.id === formState.puppyId) ?? inquiryPuppy;

  const handleClose = () => {
    setInquirySubmitted(false);
    setErrorMsg('');
    setSubmitting(false);
    setInquiryModalOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          puppyId: formState.puppyId,
          name: formState.name.trim(),
          email: formState.email.trim(),
          phone: formState.phone.trim(),
          city: formState.city.trim(),
          state: formState.state,
          inquiryType: formState.inquiryType,
          message: formState.message.trim(),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErrorMsg(
          data.error ||
            'Unable to send inquiry right now. Please email adopt@miniaturetoypoodle.com.'
        );
        return;
      }

      setInquirySubmitted(true);
      const convValue = selectedPuppy
        ? formState.inquiryType.includes('Deposit')
          ? selectedPuppy.deposit
          : selectedPuppy.price
        : 700;
      const txId = `MTP-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
      const win = window as Window & {
        gtag_report_conversion?: (
          url?: string,
          value?: number,
          transactionId?: string
        ) => boolean;
        gtag?: (...args: unknown[]) => void;
      };
      if (typeof win.gtag_report_conversion === 'function') {
        win.gtag_report_conversion(undefined, convValue, txId);
      } else {
        win.gtag?.('event', 'conversion', {
          send_to: 'AW-17761994310/XBfdCOSh0ccbEMaMypVC',
          value: convValue,
          currency: 'USD',
          transaction_id: txId,
        });
      }
    } catch {
      setErrorMsg(
        'Network error while sending inquiry. Please email adopt@miniaturetoypoodle.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-4 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        aria-hidden="true"
        onClick={handleClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={selectedPuppy ? `Inquire About ${selectedPuppy.name}` : 'Request Puppy Information'}
        className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 relative z-10 shadow-2xl space-y-5 my-4 sm:my-auto"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase text-[#C87D55]">
              {selectedPuppy ? 'Puppy Information Form' : 'Puppy & Delivery Information Form'}
            </span>
            <h3 className="text-2xl font-serif font-bold text-[#2C2623]">
              {selectedPuppy
                ? `Inquire About ${selectedPuppy.name}`
                : 'Request Puppy Information'}
            </h3>
            {selectedPuppy && (
              <p className="text-xs text-[#2C2623]/70 mt-0.5">
                {selectedPuppy.breed} · {selectedPuppy.color} · ${selectedPuppy.price.toLocaleString()} USD (${selectedPuppy.deposit} deposit)
              </p>
            )}
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-full hover:bg-gray-100 cursor-pointer shrink-0"
            aria-label="Close Inquiry Form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {inquirySubmitted ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#6B8E78] text-white flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-lg text-[#2C2623]">
              Inquiry Sent Successfully!
            </h4>
            <p className="text-xs text-[#2C2623]/70 leading-relaxed">
              {selectedPuppy
                ? `Your information form for ${selectedPuppy.name} has been sent to `
                : 'Your information form has been sent to '}
              <span className="font-semibold text-[#2C2623]">adopt@miniaturetoypoodle.com</span>.
              Our breeder team has sent a confirmation to your email and will follow up shortly.
            </p>
            <button
              onClick={handleClose}
              className="px-6 py-2 bg-[#2C2623] text-white text-xs font-semibold rounded-full cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {errorMsg && (
              <div className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
                {errorMsg}{' '}
                <a
                  href="mailto:adopt@miniaturetoypoodle.com"
                  className="underline font-semibold"
                >
                  adopt@miniaturetoypoodle.com
                </a>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="text-xs font-semibold text-[#2C2623]/75 block mb-1">
                  Your Full Name
                </label>
                <input
                  required
                  type="text"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  disabled={submitting}
                  className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#2C2623]/75 block mb-1">
                  Phone Number
                </label>
                <input
                  required
                  type="tel"
                  value={formState.phone}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  disabled={submitting}
                  className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#2C2623]/75 block mb-1">
                Email Address
              </label>
              <input
                required
                type="email"
                value={formState.email}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, email: e.target.value }))
                }
                disabled={submitting}
                className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                placeholder="jane@example.com"
              />
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="text-xs font-semibold text-[#2C2623]/75 block mb-1">
                  City
                </label>
                <input
                  required
                  type="text"
                  value={formState.city}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, city: e.target.value }))
                  }
                  disabled={submitting}
                  className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                  placeholder="Your city"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#2C2623]/75 block mb-1">
                  State
                </label>
                <select
                  value={formState.state}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, state: e.target.value }))
                  }
                  disabled={submitting}
                  className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                >
                  {US_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="text-xs font-semibold text-[#2C2623]/75 block mb-1">
                  Puppy of Interest
                </label>
                <select
                  value={formState.puppyId}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, puppyId: e.target.value }))
                  }
                  disabled={submitting}
                  className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                >
                  <option value="">Any Available Puppy</option>
                  {PUPPIES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.color} {p.breed})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#2C2623]/75 block mb-1">
                  How Can We Help?
                </label>
                <select
                  value={formState.inquiryType}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, inquiryType: e.target.value }))
                  }
                  disabled={submitting}
                  className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                >
                  {INQUIRY_TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#2C2623]/75 block mb-1">
                Your Message &amp; Household Info
              </label>
              <textarea
                required
                rows={3}
                value={formState.message}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, message: e.target.value }))
                }
                disabled={submitting}
                className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                placeholder="Tell us about your family, timeline, or questions about delivery..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-full bg-[#C87D55] text-white font-semibold text-xs hover:bg-[#b06a44] transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Submitting Information...' : 'Submit Inquiry Form'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
