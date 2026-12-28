import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useCart } from "../../context/CartContext.tsx";
import type { Product } from "../../data/products.ts";

// Round + on touch screens; a bar that springs up on hover where a mouse exists
const addButton =
  "absolute bottom-2 right-2 h-11 w-11 cursor-pointer rounded-full border-0 bg-forest font-semibold text-cream transition duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-95 [@media(hover:hover)]:inset-x-4 [@media(hover:hover)]:bottom-4 [@media(hover:hover)]:w-auto [@media(hover:hover)]:translate-y-20 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100";

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addItem } = useCart();
  const { id, title, price, img, type } = product;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 3) * 0.1 }}
    >
      <div className="group relative overflow-hidden rounded-[20px] bg-sand transition-colors [@media(hover:hover)]:hover:bg-sage">
        <Link to={`/products/${id}`}>
          {/* Bottom padding keeps the button off the product */}
          <img src={img} alt={title} className="block h-56 w-full object-contain px-3 pb-14 pt-4 md:h-[400px] md:px-8 md:pb-20 md:pt-8" />
        </Link>
        <button
          type="button"
          aria-label={`Quick add ${title}`}
          onClick={() => addItem({ id, title, price, img, quantity: 1 })}
          className={addButton}
        >
          <span className="text-2xl [@media(hover:hover)]:hidden">+</span>
          <span className="hidden [@media(hover:hover)]:inline">Quick add</span>
        </button>
      </div>
      <div className="mt-3 flex flex-col justify-between md:flex-row">
        <Link to={`/products/${id}`} className="text-lg font-semibold text-ink no-underline">
          {title}
        </Link>
        <span className="text-lg font-semibold">${price}</span>
      </div>
      <p className="m-0 text-sm text-ink/60">{type}</p>
    </motion.article>
  );
}
