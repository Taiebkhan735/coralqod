'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight, Tag } from 'lucide-react';
import { useCart } from '@/components/providers/CartProvider';
import { formatPrice } from '@/lib/apps-data';

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQty,
    subtotalCents,
    totalCents,
    couponCode,
    discountPercent,
    applyCoupon,
  } = useCart();

  const [codeInput, setCodeInput] = useState('');
  const [couponMsg, setCouponMsg] = useState('');

  const handleCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await applyCoupon(codeInput);
    setCouponMsg(res.message);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[70] bg-[#1F2340]/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-label="Harvest Basket"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col border-l border-border bg-bg p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-primary" />
                <h2 className="font-display text-lg font-bold text-fg">Harvest Basket</h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close basket"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-base font-semibold text-fg">Your basket is empty</p>
                  <p className="mt-2 max-w-xs text-sm text-muted">
                    Explore Coralqod apps and add a license to receive instant download links and keys.
                  </p>
                  <Link
                    href="/apps"
                    onClick={closeCart}
                    className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-fg"
                  >
                    Browse Catalog
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.slug}-${item.tier}`}
                    className="rounded-2xl border border-border bg-surface p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display font-semibold text-fg">{item.name}</p>
                        <p className="text-xs text-muted capitalize">{item.tier} License</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.slug, item.tier)}
                        aria-label={`Remove ${item.name}`}
                        className="text-muted hover:text-accent"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQty(item.slug, item.quantity - 1, item.tier)}
                          aria-label="Decrease quantity"
                          className="p-1 text-muted hover:text-fg"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[20px] text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.slug, item.quantity + 1, item.tier)}
                          aria-label="Increase quantity"
                          className="p-1 text-muted hover:text-fg"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-display font-bold text-fg">
                        {formatPrice(item.priceCents * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-border pt-4">
                <form onSubmit={handleCoupon} className="mb-4 flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                    <input
                      type="text"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      placeholder="Coupon (e.g. HARVEST20)"
                      className="w-full rounded-full border border-border bg-surface py-2 pl-9 pr-3 text-xs text-fg placeholder:text-muted focus:border-primary focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full border border-border bg-surface-2 px-4 py-2 text-xs font-semibold text-fg hover:border-primary"
                  >
                    Apply
                  </button>
                </form>

                {couponMsg && (
                  <p className="mb-3 text-xs text-primary">{couponMsg}</p>
                )}

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-muted">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotalCents)}</span>
                  </div>
                  {discountPercent > 0 && (
                    <div className="flex justify-between text-primary">
                      <span>Discount ({couponCode} · {discountPercent}%)</span>
                      <span>-{formatPrice(subtotalCents - totalCents)}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-1 font-display text-base font-bold text-fg">
                    <span>Total</span>
                    <span>{formatPrice(totalCents)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-fg shadow-[0_0_24px_rgba(240,103,74,0.3)] transition-transform hover:scale-[1.01]"
                >
                  <span>Proceed to Secure Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
