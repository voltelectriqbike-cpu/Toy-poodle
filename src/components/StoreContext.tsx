'use client';

import React, { createContext, useContext, useState } from 'react';
import type { Puppy } from '@/data/puppies';

interface StoreContextValue {
  inquiryModalOpen: boolean;
  setInquiryModalOpen: (open: boolean) => void;
  inquiryPuppy: Puppy | null;
  openInquiryModal: (puppy?: Puppy | null) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquiryPuppy, setInquiryPuppy] = useState<Puppy | null>(null);

  const openInquiryModal = (puppy?: Puppy | null) => {
    setInquiryPuppy(puppy ?? null);
    setInquiryModalOpen(true);
  };

  return (
    <StoreContext.Provider
      value={{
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
