import React from "react";
import { motion, useReducedMotion } from "motion/react";

const message = "Free shipping on orders over $200";
const repeats = Array(6).fill(message);

export default function Marquee() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="overflow-hidden bg-forest py-3 text-cream">
      {/* Two equal halves: moving by one half loops without a visible jump */}
      <motion.div
        className="flex w-max"
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 25, ease: "linear", repeat: Infinity }}
      >
        {[0, 1].map((half) => (
          <ul
            key={half}
            aria-hidden={half === 1}
            className="m-0 flex list-none p-0"
          >
            {repeats.map((text, index) => (
              <li
                key={index}
                className="whitespace-nowrap px-8 text-sm font-medium"
              >
                {text}
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}