'use client';

import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { useStore } from './StoreContext';

export function InquiryModal() {
  const { inquiryModalOpen, setInquiryModalOpen, inquiryPuppy } = useStore();
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  useEffect(() => {
    if (inquiryModalOpen) {
      setInquirySubmitted(false);
      setErrorMsg('');
      setFormState((prev) => ({
        ...prev,
        message: inquiryPuppy
          ? `Hi, I am very interested in ${inquiryPuppy.name} and would like to know more about pickup/delivery options.`
          : '',
      }));
    }
  }, [inquiryModalOpen, inquiryPuppy]);

  if (!inquiryModalOpen) return null;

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
          puppyId: inquiryPuppy?.id ?? '',
          name: formState.name.trim(),
          email: formState.email.trim(),
          phone: formState.phone.trim(),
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
    } catch {
      setErrorMsg(
        'Network error while sending inquiry. Please email adopt@miniaturetoypoodle.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose} />
      <div className="bg-white rounded-2xl max-w-lg w-full p-8 relative z-10 shadow-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase text-[#C87D55]">
              {inquiryPuppy ? 'Puppy Inquiry' : 'Contact Us'}
            </span>
            <h3 className="text-2xl font-serif font-bold text-[#2C2623]">
              {inquiryPuppy ? `Ask About ${inquiryPuppy.name}` : 'Contact Our Nursery'}
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-full hover:bg-gray-100 cursor-pointer"
            aria-label="Close Inquiry Modal"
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
            <p className="text-xs text-[#2C2623]/70">
              {inquiryPuppy
                ? `Your question regarding ${inquiryPuppy.name} has been sent to `
                : 'Your message has been sent to '}
              <span className="font-semibold text-[#2C2623]">adopt@miniaturetoypoodle.com</span>.
              Our breeder will reply by email or phone shortly.
            </p>
            <button
              onClick={handleClose}
              className="px-6 py-2 bg-[#2C2623] text-white text-xs font-semibold rounded-full cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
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
            <div>
              <label className="text-xs font-semibold text-[#2C2623]/70 block mb-1">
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
              <label className="text-xs font-semibold text-[#2C2623]/70 block mb-1">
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
            <div>
              <label className="text-xs font-semibold text-[#2C2623]/70 block mb-1">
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
            <div>
              <label className="text-xs font-semibold text-[#2C2623]/70 block mb-1">
                Your Question / Message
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
                placeholder="I would love to know more about flight nanny delivery to..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-full bg-[#C87D55] text-white font-semibold text-xs hover:bg-[#b06a44] transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
