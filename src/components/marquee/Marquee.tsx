import React from "react";
import { motion, useReducedMotion } from "motion/react";

const messages = [
  "Free shipping available",
  "Express delivery",
  "Pick up option",
  "Demo store",
];

export default function Marquee() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="overflow-hidden bg-black py-3 text-white">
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
            {[...messages, ...messages].map((message, index) => (
              <li
                key={index}
                className="whitespace-nowrap px-8 text-sm font-medium uppercase tracking-widest"
              >
                {message}
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}
