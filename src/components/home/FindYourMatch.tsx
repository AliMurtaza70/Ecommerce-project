import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "../../context/CartContext.tsx";
import { products } from "../../data/products.ts";

const matches = [
  { place: "At home", productId: 1, text: "Soft cushions and 40 hours of battery for long evenings in." },
  { place: "Commuting", productId: 5, text: "Active noise cancelling quiets the ride, and the case fits in a pocket." },
  { place: "Working out", productId: 6, text: "Ear hooks stay put, and the IPX5 rating handles sweat." },
];

export default function FindYourMatch() {
  const { addItem } = useCart();
  const [selected, setSelected] = useState(matches[1]);
  const { id, title, price, img } = products.find((item) => item.id === selected.productId)!;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <h2 className="m-0 font-display text-4xl font-extrabold text-forest md:text-6xl">Find your match</h2>
      <div className="my-6 flex flex-wrap gap-2">
        {matches.map((match) => (
          <button
            key={match.place}
            type="button"
            aria-pressed={match === selected}
            onClick={() => setSelected(match)}
            className={`cursor-pointer rounded-full border border-sage px-5 py-3 font-semibold active:scale-95 ${
              match === selected ? "bg-forest text-cream" : "bg-transparent text-ink"
            }`}
          >
            {match.place}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={id}
          className="grid items-center gap-8 md:grid-cols-2 md:gap-16"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.25 }}
        >
          <div className="rounded-[20px] bg-sand p-8">
            <img src={img} alt={title} className="h-72 w-full object-contain md:h-[420px]" />
          </div>
          <div>
            <h3 className="m-0 font-display text-4xl font-extrabold text-forest">{title}</h3>
            <p className="my-4 max-w-md text-ink/70">{selected.text}</p>
            <p className="mb-5 text-2xl font-semibold">${price}</p>
            <button
              type="button"
              onClick={() => addItem({ id, title, price, img, quantity: 1 })}
              className="cursor-pointer rounded-full bg-forest px-9 py-4 font-semibold text-cream transition active:scale-95"
            >
              Add to cart
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
