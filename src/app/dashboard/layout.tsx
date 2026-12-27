import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import Navbar from "../../components/navbar/Navbar.tsx";

const headline = ["Hear", "every"];
const rotatingWords = ["detail.", "beat.", "whisper."];
const spring = { type: "spring", stiffness: 120, damping: 18 } as const;

export default function DashboardLayout() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setWordIndex((index) => (index + 1) % rotatingWords.length),
      2500
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Navbar stays outside the hero so it can stick for the whole page */}
      <Navbar />
      <section className="flex min-h-[calc(100vh-72px)] items-end bg-[#ffc247] bg-[url(/icons/bg.png)] bg-cover bg-[position:20%_top] md:items-center">
        <div className="mx-auto flex w-full max-w-6xl justify-end px-5 py-10">
          <div className="w-full md:w-1/2">
            <h1 className="m-0 text-6xl font-semibold leading-none tracking-tighter text-black lg:text-8xl">
              {headline.map((word, index) => (
                <span key={word} className="block overflow-hidden pb-2">
                  <motion.span
                    className="block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ ...spring, delay: index * 0.12 }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              <span className="block overflow-hidden pb-3">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingWords[wordIndex]}
                    className="block text-white"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-110%" }}
                    transition={{ duration: 0.35 }}
                  >
                    {rotatingWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            <p className="my-6 text-lg text-black/70">
              Headphones and speakers made for long, happy listening.
            </p>

            <motion.div
              className="inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/products"
                className="inline-block rounded-full bg-black px-8 py-4 font-medium text-white"
              >
                Shop now
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}