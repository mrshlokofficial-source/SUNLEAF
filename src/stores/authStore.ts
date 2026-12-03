import { create } from 'zustand';
import type { Session, User } from '@supabase/supabase-js';
import type { Profile } from '@/types/database';
import { supabase } from '@/lib/supabase';
import { useCartStore } from './cartStore';

interface AuthState {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  wishlistIds: string[];
  initialize: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  toggleWishlist: (productId: string) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  session: null,
  user: null,
  profile: null,
  loading: true,
  wishlistIds: [],

  initialize: async () => {
    if (!supabase) {
      set({ loading: false });
      return;
    }

    const { data } = await supabase.auth.getSession();
    set({ session: data.session, user: data.session?.user ?? null });

    if (data.session?.user) {
      await get().refreshProfile();
      void useCartStore.getState().syncWithDatabase(data.session.user.id);
    }

    supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      set({ session: nextSession, user: nextSession?.user ?? null });
      if (nextSession?.user) {
        await get().refreshProfile();
        void useCartStore.getState().syncWithDatabase(nextSession.user.id);
      } else {
        set({ profile: null, wishlistIds: [] });
      }
    });

    set({ loading: false });
  },

  refreshProfile: async () => {
    const user = get().user;
    if (!supabase || !user) return;

    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    const { data: wishlistRows } = await supabase
      .from('wishlist')
      .select('product_id')
      .eq('user_id', user.id);

    set({
      profile: (profileData as Profile | null) ?? null,
      wishlistIds: (wishlistRows ?? []).map((r: { product_id: string }) => r.product_id),
    });
  },

  toggleWishlist: async (productId: string) => {
    const user = get().user;
    const current = get().wishlistIds;
    const exists = current.includes(productId);
    if (!supabase || !user) {
      set({
        wishlistIds: exists
          ? current.filter((id) => id !== productId)
          : [...current, productId],
      });
      return;
    }
    if (exists) {
      await supabase
        .from('wishlist')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', productId);
      set({ wishlistIds: current.filter((id) => id !== productId) });
    } else {
      await supabase
        .from('wishlist')
        .insert({ user_id: user.id, product_id: productId });
      set({ wishlistIds: [...current, productId] });
    }
  },

  signOut: async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    set({ session: null, user: null, profile: null, wishlistIds: [] });
  },
}));
