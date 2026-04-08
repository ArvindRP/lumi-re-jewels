import type { WishlistState } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],

      addToWishlist: (productId: string) => {
        set((state) => ({
          productIds: [...state.productIds, productId],
        }));
      },

      removeFromWishlist: (productId: string) => {
        set((state) => ({
          productIds: state.productIds.filter((id) => id !== productId),
        }));
      },

      isInWishlist: (productId: string) => {
        return get().productIds.includes(productId);
      },
    }),
    {
      name: "aetheria-wishlist",
    },
  ),
);
