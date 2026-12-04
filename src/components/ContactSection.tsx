'use client';

import React, { useState } from 'react';
import { Check, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { PUPPIES } from '@/data/puppies';

export function ContactSection() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [formState, setFormState] = useState({
    puppyId: '',
    name: '',
    email: '',
    phone: '',
    message: '',
  });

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
          message: formState.message.trim(),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErrorMsg(
          data.error ||
            'Unable to send message right now. Please email adopt@miniaturetoypoodle.com.'
        );
        return;
      }

      setSubmitted(true);
      setFormState({
        puppyId: '',
        name: '',
        email: '',
        phone: '',
        message: '',
      });
    } catch {
      setErrorMsg(
        'Network error while sending message. Please email adopt@miniaturetoypoodle.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 px-6 bg-[#F3EEE6]/70 border-t border-[#2C2623]/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C87D55] mb-2 block">
              DIRECT NURSERY CONTACT
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C2623]">
              Questions About a Puppy or Delivery?
            </h2>
            <p className="text-sm text-[#2C2623]/75 leading-relaxed mt-3">
              Send a message straight to our breeder inbox at{' '}
              <a
                href="mailto:adopt@miniaturetoypoodle.com"
                className="font-semibold text-[#C87D55] hover:underline"
              >
                adopt@miniaturetoypoodle.com
              </a>{' '}
              or reach us directly by text or phone for immediate litter updates.
            </p>
          </div>

          <div className="space-y-4 text-xs text-[#2C2623]/80 bg-white p-6 rounded-2xl border border-[#2C2623]/10 shadow-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#C87D55] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#2C2623]">Nursery Address</p>
                <p>6131 Ronald Reagan Dr, Lake St Louis, MO 63367, United States</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#C87D55] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#2C2623]">Email</p>
                <a
                  href="mailto:adopt@miniaturetoypoodle.com"
                  className="text-[#C87D55] font-semibold hover:underline"
                >
                  adopt@miniaturetoypoodle.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#C87D55] shrink-0 mt-0.5" />
              <div className="space-y-2">
                <p className="font-bold text-[#2C2623]">
                  (660) 851-8508{' '}
                  <span className="font-normal text-[#2C2623]/60">
                    (Calls &amp; Messages only)
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="sms:+16608518508"
                    className="px-3.5 py-1.5 rounded-full border border-[#2C2623]/20 text-[#2C2623] font-semibold inline-flex items-center gap-1.5 hover:bg-[#FAF8F5]"
                  >
                    <MessageSquare className="w-3 h-3 text-[#C87D55]" />
                    Message
                  </a>
                  <a
                    href="tel:+16608518508"
                    className="px-3.5 py-1.5 rounded-full bg-[#2C2623] text-white font-semibold inline-flex items-center gap-1.5 hover:bg-[#3d3430]"
                  >
                    <Phone className="w-3 h-3 text-[#C87D55]" />
                    Direct Call
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-[#2C2623]/10 shadow-sm">
          {submitted ? (
            <div className="text-center py-10 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#6B8E78] text-white flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#2C2623]">
                Message Sent to adopt@miniaturetoypoodle.com
              </h3>
              <p className="text-xs text-[#2C2623]/75 max-w-md mx-auto">
                Thank you for contacting Miniature Toy Poodle. Our team has sent a confirmation to your email and will reply shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 bg-[#2C2623] text-white text-xs font-semibold rounded-full cursor-pointer"
              >
                Send Another Message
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    placeholder="Jane Doe"
                    className="w-full px-3.5 py-2.5 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                  />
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
                    placeholder="jane@example.com"
                    className="w-full px-3.5 py-2.5 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    placeholder="(555) 123-4567"
                    className="w-full px-3.5 py-2.5 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#2C2623]/75 block mb-1">
                    Puppy of Interest (Optional)
                  </label>
                  <select
                    value={formState.puppyId}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, puppyId: e.target.value }))
                    }
                    disabled={submitting}
                    className="w-full px-3.5 py-2.5 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                  >
                    <option value="">General Inquiry</option>
                    {PUPPIES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} — {p.breed} ({p.color})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#2C2623]/75 block mb-1">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, message: e.target.value }))
                  }
                  disabled={submitting}
                  placeholder="Tell us what you are looking for, your city/state, or any questions about our Toy & Miniature Poodles..."
                  className="w-full px-3.5 py-2.5 text-xs bg-[#FAF8F5] border border-[#2C2623]/20 rounded-xl disabled:opacity-60"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-full bg-[#C87D55] text-white font-semibold text-xs hover:bg-[#b06a44] transition-colors shadow-sm cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
