import React from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "motion/react";
import { useCart } from "../../context/CartContext.tsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors hover:text-black ${
    isActive ? "text-black" : "text-neutral-500"
  }`;

export default function Navbar() {
  const { items } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/60 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="text-2xl font-semibold tracking-tight text-black">
          Sonora.
        </Link>

        <div className="flex gap-6 sm:gap-10">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/cart"
            className="flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white"
          >
            Cart
            {/* A new key on each change replays the bounce */}
            <motion.span
              key={itemCount}
              initial={{ scale: 1.6 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 15 }}
              className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs text-black"
            >
              {itemCount}
            </motion.span>
          </Link>
        </motion.div>
      </nav>
    </header>
  );
}