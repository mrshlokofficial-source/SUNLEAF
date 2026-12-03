import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '@/lib/supabase';

export interface CartItem {
  productId: string;
  variantId: string;
  slug: string;
  sku: string;
  name: string;
  packLabel: string;
  unitPrice: number;
  mrp: number;
  priceTbc?: boolean;
  gstRate: number;
  weightG: number;
  qty: number;
  imageUrl: string | null;
  altText: string;
  maxStock: number;
}

interface CartState {
  items: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  addItem: (item: CartItem) => void;
  updateQty: (variantId: string, qty: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
  syncWithDatabase: (userId: string) => Promise<void>;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,
      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      toggleDrawer: () => set((s) => ({ isDrawerOpen: !s.isDrawerOpen })),
      addItem: (newItem) => {
        set((state) => {
          const existing = state.items.find((i) => i.variantId === newItem.variantId);
          if (existing) {
            const nextQty = Math.min(existing.qty + newItem.qty, newItem.maxStock || 999);
            return {
              items: state.items.map((i) =>
                i.variantId === newItem.variantId ? { ...i, qty: nextQty } : i
              ),
              isDrawerOpen: true,
            };
          }
          return {
            items: [...state.items, newItem],
            isDrawerOpen: true,
          };
        });
      },
      updateQty: (variantId, qty) => {
        if (qty <= 0) {
          get().removeItem(variantId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.variantId === variantId
              ? { ...i, qty: Math.min(qty, i.maxStock || 999) }
              : i
          ),
        }));
      },
      removeItem: (variantId) => {
        set((state) => ({
          items: state.items.filter((i) => i.variantId !== variantId),
        }));
      },
      clearCart: () => set({ items: [] }),
      syncWithDatabase: async (userId: string) => {
        if (!supabase || !userId) return;
        try {
          const localItems = get().items;
          const { data: existingCart } = await supabase
            .from('carts')
            .select('id')
            .eq('user_id', userId)
            .maybeSingle();

          let cartId = existingCart?.id as string | undefined;
          if (!cartId) {
            const { data: created } = await supabase
              .from('carts')
              .insert({ user_id: userId })
              .select('id')
              .single();
            cartId = created?.id;
          }
          if (!cartId) return;

          if (localItems.length > 0) {
            for (const item of localItems) {
              await supabase.from('cart_items').upsert(
                {
                  cart_id: cartId,
                  variant_id: item.variantId,
                  qty: item.qty,
                },
                { onConflict: 'cart_id,variant_id' }
              );
            }
          }
        } catch {
          // Safe fallback if user cart tables are not yet seeded
        }
      },
    }),
    {
      name: 'sunleaf-cart-v1',
      partialize: (state) => ({ items: state.items }),
    }
  )
);
