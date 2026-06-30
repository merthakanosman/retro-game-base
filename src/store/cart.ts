import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Listing } from '@/types';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (listing: Listing) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (listing) => {
        const already = get().items.some((i) => i.listing.id === listing.id);
        if (already) return;
        set((s) => ({ items: [...s.items, { listing, quantity: 1 }] }));
      },
      removeItem: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.listing.id !== id) })),
      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
    }),
    { name: 'relic-base-cart' }
  )
);
