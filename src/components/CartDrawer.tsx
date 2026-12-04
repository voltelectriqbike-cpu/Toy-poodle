'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Building2,
  Check,
  CreditCard,
  ShoppingBag,
  Smartphone,
  Wallet,
  X,
} from 'lucide-react';
import { US_STATES } from '@/data/puppies';
import { useStore } from './StoreContext';

type PaymentMethod = 'Apple Pay' | 'Zelle' | 'Credit Card' | 'Bank Transfer';

const PAYMENT_METHODS: {
  id: PaymentMethod;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'Apple Pay', label: 'Apple Pay', icon: Smartphone },
  { id: 'Zelle', label: 'Zelle', icon: Wallet },
  { id: 'Credit Card', label: 'Credit Card', icon: CreditCard },
  { id: 'Bank Transfer', label: 'Bank Transfer', icon: Building2 },
];

export function CartDrawer() {
  const {
    cartItems,
    cartDrawerOpen,
    setCartDrawerOpen,
    removeFromCart,
    clearCart,
    calculateTotal,
  } = useStore();

  const [checkoutStep, setCheckoutStep] = useState<
    'cart' | 'shipping' | 'payment' | 'success'
  >('cart');
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<PaymentMethod>('Apple Pay');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reservationReference, setReservationReference] = useState('');
  const [customerForm, setCustomerForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    state: 'CA',
  });

  const handleConfirmReservation = async () => {
    if (submitting) return;
    setFormError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/reservation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: {
            name: customerForm.name.trim(),
            email: customerForm.email.trim(),
            phone: customerForm.phone.trim(),
            city: customerForm.city.trim(),
            state: customerForm.state,
          },
          puppyIds: cartItems.map((item) => item.puppy.id),
          paymentMethod: selectedPaymentMethod,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        referenceId?: string;
      };

      if (!res.ok) {
        setFormError(
          data.error ||
            'Unable to submit reservation right now. Please email adopt@miniaturetoypoodle.com.'
        );
        return;
      }

      setReservationReference(data.referenceId || '');
      setCheckoutStep('success');
    } catch {
      setFormError(
        'Network error while submitting reservation. Please email adopt@miniaturetoypoodle.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!cartDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setCartDrawerOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          <div className="p-6 border-b border-[#2C2623]/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C87D55]" />
              <h2 className="text-lg font-serif font-bold text-[#2C2623]">
                Puppy Reservation Cart
              </h2>
            </div>
            <button
              onClick={() => setCartDrawerOpen(false)}
              className="p-2 rounded-full hover:bg-[#2C2623]/5 text-[#2C2623] cursor-pointer"
              aria-label="Close Cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-grow overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FAF8F5] text-[#2C2623]/40 flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="text-sm font-medium text-[#2C2623]">
                  Your reservation cart is empty
                </p>
                <p className="text-xs text-[#2C2623]/60 max-w-xs mx-auto">
                  Browse our available Toy and Miniature Poodle puppies and reserve yours with a $500 USD deposit.
                </p>
                <Link
                  href="/puppies"
                  onClick={() => setCartDrawerOpen(false)}
                  className="inline-block px-6 py-2.5 bg-[#C87D55] text-white text-xs font-semibold rounded-full"
                >
                  Browse Available Puppies
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.puppy.id}
                    className="flex gap-4 p-4 rounded-xl bg-[#FAF8F5] border border-[#2C2623]/10 items-center"
                  >
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={item.puppy.image}
                        alt={item.puppy.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-serif font-bold text-sm text-[#2C2623]">
                        {item.puppy.name}
                      </h4>
                      <p className="text-xs text-[#2C2623]/70">
                        {item.puppy.breed} · {item.puppy.gender}
                      </p>
                      <p className="text-xs font-bold text-[#C87D55] mt-1 tabular-nums">
                        Reservation Deposit: ${item.puppy.deposit} USD
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.puppy.id)}
                      className="text-xs text-red-600 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="p-6 border-t border-[#2C2623]/10 bg-[#FAF8F5] space-y-4">
              <div className="flex justify-between items-center text-sm font-bold text-[#2C2623]">
                <span>Total Deposit Due Today:</span>
                <span className="text-xl text-[#C87D55] tabular-nums">
                  ${calculateTotal().toLocaleString()} USD
                </span>
              </div>

              {formError && (
                <p className="text-xs font-medium text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                  {formError}
                </p>
              )}

              {checkoutStep === 'cart' && (
                <button
                  onClick={() => {
                    setFormError('');
                    setCheckoutStep('shipping');
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#C87D55] text-white font-semibold text-sm hover:bg-[#b06a44] transition-all shadow-md cursor-pointer"
                >
                  Proceed to Secure Checkout
                </button>
              )}

              {checkoutStep === 'shipping' && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2C2623]">
                    US Delivery &amp; Contact Info
                  </h4>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={customerForm.name}
                    onChange={(e) =>
                      setCustomerForm({ ...customerForm, name: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-[#2C2623]/20 rounded-lg"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={customerForm.email}
                    onChange={(e) =>
                      setCustomerForm({ ...customerForm, email: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-[#2C2623]/20 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Phone Number"
                    value={customerForm.phone}
                    onChange={(e) =>
                      setCustomerForm({ ...customerForm, phone: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs bg-white border border-[#2C2623]/20 rounded-lg"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="City"
                      value={customerForm.city}
                      onChange={(e) =>
                        setCustomerForm({ ...customerForm, city: e.target.value })
                      }
                      className="px-3 py-2 text-xs bg-white border border-[#2C2623]/20 rounded-lg"
                    />
                    <select
                      value={customerForm.state}
                      onChange={(e) =>
                        setCustomerForm({ ...customerForm, state: e.target.value })
                      }
                      className="px-3 py-2 text-xs bg-white border border-[#2C2623]/20 rounded-lg"
                    >
                      {US_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={() => {
                      if (!customerForm.name.trim() || !customerForm.email.trim() || !customerForm.phone.trim()) {
                        setFormError('Please fill in your name, email, and phone.');
                        return;
                      }
                      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerForm.email.trim())) {
                        setFormError('Please enter a valid email address.');
                        return;
                      }
                      setFormError('');
                      setCheckoutStep('payment');
                    }}
                    className="w-full py-3 rounded-xl bg-[#2C2623] text-white font-semibold text-xs hover:bg-[#3d3430] cursor-pointer"
                  >
                    Continue to Payment Method
                  </button>
                </div>
              )}

              {checkoutStep === 'payment' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#2C2623]">
                      Select Payment Method
                    </h4>
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('shipping')}
                      className="text-xs text-[#C87D55] hover:underline cursor-pointer"
                    >
                      Edit Info
                    </button>
                  </div>

                  <div
                    role="radiogroup"
                    aria-label="Payment method"
                    className="grid grid-cols-2 gap-2.5"
                  >
                    {PAYMENT_METHODS.map((method) => {
                      const Icon = method.icon;
                      const isSelected = selectedPaymentMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => setSelectedPaymentMethod(method.id)}
                          className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer text-left ${
                            isSelected
                              ? 'bg-[#2C2623] text-white border-[#2C2623] shadow-sm'
                              : 'bg-white text-[#2C2623] border-[#2C2623]/15 hover:border-[#C87D55]'
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isSelected ? 'text-[#C87D55]' : 'text-[#2C2623]/60'
                            }`}
                          />
                          <span className="truncate">{method.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-[11px] text-[#2C2623]/65 leading-relaxed">
                    No payment details are required on this form. Once confirmed, our team will send secure {selectedPaymentMethod} instructions directly to {customerForm.email}.
                  </p>

                  <button
                    onClick={handleConfirmReservation}
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl bg-[#C87D55] text-white font-semibold text-xs hover:bg-[#b06a44] transition-all shadow-md cursor-pointer disabled:opacity-60"
                  >
                    {submitting
                      ? 'Sending Reservation...'
                      : `Confirm Reservation ($${calculateTotal().toLocaleString()} USD)`}
                  </button>
                </div>
              )}

              {checkoutStep === 'success' && (
                <div className="text-center space-y-3 py-4">
                  <div className="w-12 h-12 rounded-full bg-[#6B8E78] text-white flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif font-bold text-base text-[#2C2623]">
                    Reservation Request Confirmed!
                  </h4>
                  {reservationReference && (
                    <p className="text-xs font-semibold text-[#C87D55]">
                      Reference ID: {reservationReference}
                    </p>
                  )}
                  <p className="text-xs text-[#2C2623]/70">
                    Thank you, {customerForm.name}! Your reservation request via{' '}
                    <span className="font-semibold text-[#2C2623]">
                      {selectedPaymentMethod}
                    </span>{' '}
                    has been sent to adopt@miniaturetoypoodle.com. Our team will contact you at {customerForm.email} within 2 hours to finalize payment and delivery to{' '}
                    {customerForm.city || 'your city'}, {customerForm.state}.
                  </p>
                  <button
                    onClick={() => {
                      clearCart();
                      setReservationReference('');
                      setCheckoutStep('cart');
                      setCartDrawerOpen(false);
                    }}
                    className="px-6 py-2 bg-[#2C2623] text-white text-xs font-semibold rounded-full cursor-pointer"
                  >
                    Close &amp; Return
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
