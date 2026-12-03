'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

export interface CartItem {
  slug: string;
  name: string;
  tagline: string;
  priceCents: number;
  accentColor: string;
  quantity: number;
  tier: 'standard' | 'team';
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  couponCode: string;
  discountPercent: number;
  subtotalCents: number;
  totalCents: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (slug: string, tier?: CartItem['tier']) => void;
  updateQty: (slug: string, quantity: number, tier?: CartItem['tier']) => void;
  applyCoupon: (code: string) => Promise<{ ok: boolean; message: string }>;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('coralqod-cart');
      if (saved) setItems(JSON.parse(saved));
      const savedCoupon = window.localStorage.getItem('coralqod-coupon');
      if (savedCoupon) {
        const parsed = JSON.parse(savedCoupon) as { code?: string; percent?: number };
        if (parsed.code && typeof parsed.percent === 'number') {
          setCouponCode(parsed.code);
          setDiscountPercent(parsed.percent);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem('coralqod-cart', JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (couponCode) {
        window.localStorage.setItem(
          'coralqod-coupon',
          JSON.stringify({ code: couponCode, percent: discountPercent })
        );
      } else {
        window.localStorage.removeItem('coralqod-coupon');
      }
    } catch {
      // Ignore storage errors
    }
  }, [couponCode, discountPercent, hydrated]);

  const addItem = (incoming: Omit<CartItem, 'quantity'>) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === incoming.slug && i.tier === incoming.tier);
      if (existing) {
        return prev.map((i) =>
          i.slug === incoming.slug && i.tier === incoming.tier
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...incoming, quantity: 1 }];
    });
    trackEvent('add_to_cart', { app: incoming.slug, price: incoming.priceCents / 100 });
    setIsOpen(true);
  };

  const matchesItem = (i: CartItem, slug: string, tier?: CartItem['tier']) =>
    i.slug === slug && (tier === undefined || i.tier === tier);

  const removeItem = (slug: string, tier?: CartItem['tier']) => {
    setItems((prev) => prev.filter((i) => !matchesItem(i, slug, tier)));
  };

  const updateQty = (slug: string, quantity: number, tier?: CartItem['tier']) => {
    if (quantity <= 0) {
      removeItem(slug, tier);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (matchesItem(i, slug, tier) ? { ...i, quantity } : i))
    );
  };

  const applyCoupon = async (code: string) => {
    const clean = code.trim().toUpperCase();
    if (!clean) {
      setCouponCode('');
      setDiscountPercent(0);
      return { ok: false, message: 'Enter a discount code.' };
    }
    try {
      const res = await fetch(`/api/coupons/validate?code=${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (data.valid) {
        setCouponCode(clean);
        setDiscountPercent(data.percentOff);
        return { ok: true, message: `${data.percentOff}% harvest discount applied.` };
      }
      return { ok: false, message: data.message || 'Invalid or expired code.' };
    } catch {
      return { ok: false, message: 'Could not validate coupon right now.' };
    }
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode('');
    setDiscountPercent(0);
  };

  const subtotalCents = items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);
  const discountCents = Math.round((subtotalCents * discountPercent) / 100);
  const totalCents = Math.max(0, subtotalCents - discountCents);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        couponCode,
        discountPercent,
        subtotalCents,
        totalCents,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        removeItem,
        updateQty,
        applyCoupon,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
