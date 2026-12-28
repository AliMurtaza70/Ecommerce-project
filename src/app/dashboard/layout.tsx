import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import Navbar from "../../components/navbar/Navbar.tsx";
import { products } from "../../data/products.ts";

const halo = products[0];

const features = [
  { title: "Soft cushions", detail: "Deep, woven fabric", place: "md:left-12 md:top-[62%]" },
  { title: "Noise cancelling", detail: halo.specs.noiseCancelling, place: "md:right-12 md:top-[52%]" },
  { title: "Battery life", detail: `Up to ${halo.specs.battery}`, place: "md:right-12 md:top-[68%]" },
];

export default function DashboardLayout() {
  const [openFeature, setOpenFeature] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <Navbar />
      {/* The negative margin lets the green run behind the floating navbar */}
      <section className="relative -mt-[86px] flex min-h-svh flex-col items-center overflow-hidden bg-[radial-gradient(circle_at_50%_55%,#2b5a44,#173b2c_62%)] px-4 pb-6 pt-28 text-cream">
        <motion.h1
          className="m-0 text-center font-display text-[27vw] font-extrabold leading-[0.95] tracking-tighter md:whitespace-nowrap md:text-[min(17vw,15rem)]"
          initial={reduceMotion ? false : { y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          Hear <br className="md:hidden" />
          it all
        </motion.h1>

        <motion.div
          className="relative -mt-2 md:-mt-16"
          initial={reduceMotion ? false : { y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 80, damping: 14, delay: 0.2 }}
        >
          <motion.img
            src="/assets/hero/headphone.webp"
            alt="Halo cream over-ear headphones"
            className="h-[40svh] w-auto max-w-full object-contain drop-shadow-2xl md:h-[62svh]"
            animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <div className="mt-4 grid w-full grid-cols-3 gap-2 md:static md:mt-0 md:block">
          {features.map((feature) => (
            <button
              key={feature.title}
              type="button"
              aria-expanded={openFeature === feature.title}
              onClick={() =>
                setOpenFeature(openFeature === feature.title ? null : feature.title)
              }
              className={`flex cursor-pointer flex-col items-center gap-2 border-0 bg-transparent p-0 text-sm font-semibold text-cream md:absolute md:flex-row md:text-base ${feature.place}`}
            >
              <span className="grid h-9 w-9 place-items-center rounded-full border border-cream">
                {openFeature === feature.title ? "−" : "+"}
              </span>
              <span className="flex flex-col md:text-left">
                {feature.title}
                {openFeature === feature.title && (
                  <span className="font-normal text-sage">{feature.detail}</span>
                )}
              </span>
            </button>
          ))}
        </div>

        <motion.div
          className="mt-6 w-full md:absolute md:bottom-8 md:left-12 md:w-auto"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <Link
            to="/products"
            className="block rounded-full bg-lime px-10 py-4 text-center font-semibold text-ink no-underline"
          >
            Shop now
          </Link>
        </motion.div>

        <p className="absolute bottom-8 right-12 m-0 hidden max-w-64 text-right text-sage md:block">
          Headphones and earbuds for long, happy listening.
        </p>
      </section>
    </>
  );
}