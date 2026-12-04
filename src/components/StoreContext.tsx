'use client';

import React, { createContext, useContext, useState } from 'react';
import type { Puppy } from '@/data/puppies';

export interface CartItem {
  puppy: Puppy;
  type: 'deposit';
}

interface StoreContextValue {
  cartItems: CartItem[];
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  addToCart: (puppy: Puppy) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  calculateTotal: () => number;
  inquiryModalOpen: boolean;
  setInquiryModalOpen: (open: boolean) => void;
  inquiryPuppy: Puppy | null;
  openInquiryModal: (puppy?: Puppy | null) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquiryPuppy, setInquiryPuppy] = useState<Puppy | null>(null);

  const addToCart = (puppy: Puppy) => {
    setCartItems((prev) => {
      if (prev.some((item) => item.puppy.id === puppy.id)) {
        return prev;
      }
      return [...prev, { puppy, type: 'deposit' }];
    });
    setCartDrawerOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.puppy.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const calculateTotal = () => {
    return cartItems.reduce((acc, item) => acc + item.puppy.deposit, 0);
  };

  const openInquiryModal = (puppy?: Puppy | null) => {
    setInquiryPuppy(puppy ?? null);
    setInquiryModalOpen(true);
  };

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        cartDrawerOpen,
        setCartDrawerOpen,
        addToCart,
        removeFromCart,
        clearCart,
        calculateTotal,
        inquiryModalOpen,
        setInquiryModalOpen,
        inquiryPuppy,
        openInquiryModal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
