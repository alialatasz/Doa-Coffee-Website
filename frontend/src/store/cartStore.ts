'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem, Product, GrindSize } from '../types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number, grind_size?: GrindSize) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  
  // Computed helpers
  getSubtotal: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, quantity = 1, grind_size = 'WHOLE_BEAN') => {
        const currentItems = get().items;
        const itemKey = `${product.id}-${grind_size}`;
        const existingIndex = currentItems.findIndex(i => i.id === itemKey);

        if (existingIndex > -1) {
          const updatedItems = [...currentItems];
          const newQty = updatedItems[existingIndex].quantity + quantity;
          // Batasi kuantitas tidak melebihi stok yang ada
          updatedItems[existingIndex].quantity = Math.min(newQty, product.stock);
          set({ items: updatedItems, isOpen: true });
        } else {
          const newItem: CartItem = {
            id: itemKey,
            product_id: product.id,
            name: product.name,
            price: Number(product.price),
            quantity: Math.min(quantity, product.stock),
            grind_size,
            image_url: product.image_url,
            origin: product.origin,
            process: product.process
          };
          set({ items: [...currentItems, newItem], isOpen: true });
        }
      },

      removeItem: (itemId) => {
        set({ items: get().items.filter(i => i.id !== itemId) });
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        set({
          items: get().items.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          )
        });
      },

      clearCart: () => {
        set({ items: [] });
      },

      toggleCart: () => set(state => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      getSubtotal: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      }
    }),
    {
      name: 'doa-coffee-cart-storage',
      storage: createJSONStorage(() => (typeof window !== 'undefined' ? localStorage : null as any)),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
