import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "../../context/CartContext.tsx";
import { FREE_SHIPPING_FROM } from "../../data/shipping.ts";
import CartLine from "./CartLine.tsx";

const primaryButton =
  "block rounded-full bg-forest py-4 text-center font-semibold text-cream no-underline active:scale-95";

export default function CartDrawer() {
  const { items, isDrawerOpen, setDrawerOpen } = useCart();
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const remaining = Math.max(FREE_SHIPPING_FROM - subtotal, 0);
  const close = () => setDrawerOpen(false);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen, setDrawerOpen]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.div
          className="fixed inset-0 z-[70] bg-ink/40 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.aside
            role="dialog"
            aria-label="Your cart"
            className="absolute inset-y-0 right-0 flex w-full flex-col bg-cream p-6 md:w-[420px]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="m-0 font-display text-3xl font-extrabold text-forest">Your cart</h2>
              <button type="button" onClick={close} aria-label="Close cart" className="h-11 w-11 cursor-pointer rounded-full border border-sage bg-transparent">
                ✕
              </button>
            </div>

            {items.length === 0 ? (
              <div className="m-auto text-center">
                <p className="mb-6 font-display text-2xl font-extrabold text-forest">Your cart is empty</p>
                <Link to="/products?type=headphones" onClick={close} className={`${primaryButton} px-8`}>
                  Browse headphones
                </Link>
              </div>
            ) : (
              <>
                <p className="mb-2 font-semibold">
                  {remaining > 0 ? `Add $${remaining} more for free shipping` : "You have free shipping"}
                </p>
                <div className="h-2 shrink-0 overflow-hidden rounded-full bg-sand">
                  <div
                    className="h-full bg-forest transition-all duration-500"
                    style={{ width: `${Math.min((subtotal / FREE_SHIPPING_FROM) * 100, 100)}%` }}
                  />
                </div>

                <ul className="m-0 flex-1 list-none overflow-y-auto p-0">
                  {items.map((item) => (
                    <CartLine key={item.id} item={item} />
                  ))}
                </ul>

                <div className="flex justify-between border-t border-ink/10 py-4 text-xl font-semibold">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <Link to="/checkout" onClick={close} className={primaryButton}>
                  Checkout
                </Link>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
