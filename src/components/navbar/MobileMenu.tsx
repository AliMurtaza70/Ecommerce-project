import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { shopLinks } from "../../data/shopLinks.ts";

export default function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[60] flex flex-col bg-forest p-6 text-cream md:hidden"
    >
      <button
        type="button"
        onClick={onClose}
        className="cursor-pointer self-end border-0 bg-transparent p-2 text-base text-cream"
      >
        Close ✕
      </button>

      <nav className="mt-10 flex flex-col gap-6">
        {shopLinks.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            onClick={onClose}
            className="font-display text-5xl font-extrabold text-cream no-underline"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <p className="mt-12 border-t border-sage/40 pt-6 text-sage">
        Demo store. No real orders.
      </p>
    </motion.div>
  );
}
