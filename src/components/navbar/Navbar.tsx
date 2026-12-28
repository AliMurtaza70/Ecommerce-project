import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useCart } from "../../context/CartContext.tsx";
import { shopLinks } from "../../data/shopLinks.ts";
import MobileMenu from "./MobileMenu.tsx";

const roundButton =
  "relative grid h-11 w-11 cursor-pointer place-items-center rounded-full border-0 bg-forest text-cream";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { items, setDrawerOpen } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <header className="sticky top-3 z-50 mx-auto my-3 w-[calc(100%-24px)] max-w-7xl rounded-full border border-white/60 bg-cream/60 backdrop-blur-xl">
        <nav className="flex items-center justify-between py-2 pl-6 pr-2">
          <Link to="/" className="font-display text-2xl font-extrabold text-forest no-underline">
            Sonora
          </Link>

          <div className="hidden gap-9 md:flex">
            {shopLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="font-semibold text-ink no-underline hover:text-forest hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex gap-2">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.92 }}>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label={`Cart, ${itemCount} items`}
                className={roundButton}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
                {itemCount > 0 && (
                  // A new key on each change replays the bounce
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 1.7 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                    className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-lime px-1 text-xs font-semibold text-ink"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </button>
            </motion.div>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setIsMenuOpen(true)}
              className={`${roundButton} md:!hidden`}
            >
              <svg width="20" height="20" stroke="currentColor" strokeWidth="2">
                <path d="M3 7h14M3 13h14" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {isMenuOpen && <MobileMenu onClose={() => setIsMenuOpen(false)} />}
    </>
  );
}