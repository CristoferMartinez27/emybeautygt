"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  productId: number;
  slug: string;
  name: string;
  imageUrl: string;
  priceCents: number;
  stock: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  remove: (productId: number) => void;
  setQty: (productId: number, qty: number) => void;
  clear: () => void;
  subtotalCents: () => number;
  count: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (item, qty = 1) => {
        const items = [...get().items];
        const i = items.findIndex((x) => x.productId === item.productId);
        if (i >= 0) {
          // aumenta sin pasar stock
          items[i].quantity = Math.min(items[i].quantity + qty, items[i].stock);
        } else {
          items.push({ ...item, quantity: Math.min(qty, item.stock) });
        }
        set({ items });
      },
      remove: (productId) => set({ items: get().items.filter(i => i.productId !== productId) }),
      setQty: (productId, qty) => {
        const items = get().items.map((i) =>
          i.productId === productId ? { ...i, quantity: Math.max(1, Math.min(qty, i.stock)) } : i
        );
        set({ items });
      },
      clear: () => set({ items: [] }),
      subtotalCents: () => get().items.reduce((s, i) => s + i.priceCents * i.quantity, 0),
      count: () => get().items.reduce((s, i) => s + i.quantity, 0),
    }),
    { name: "emybeautygt-cart" }
  )
);
