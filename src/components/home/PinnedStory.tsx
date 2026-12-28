import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { storySteps } from "./storySteps.ts";

export default function PinnedStory() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  // 0 when the section reaches the top of the screen, 1 when it is about to leave
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setActive(Math.min(Math.floor(progress * storySteps.length), storySteps.length - 1));
  });

  return (
    // The extra height is what you scroll through while the screen stays pinned
    <section ref={ref} className="relative hidden h-[300vh] md:block">
      <div className="sticky top-0 mx-auto grid h-screen max-w-6xl grid-cols-2 items-center gap-20 px-8">
        <div className="relative h-[75vh] overflow-hidden rounded-[20px]">
          {storySteps.map((step, index) => (
            <motion.img
              key={step.img}
              src={step.img}
              alt={step.alt}
              className="absolute inset-0 h-full w-full object-cover"
              initial={false}
              animate={{ y: index <= active ? "0%" : "100%" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </div>

        <div>
          <motion.div key={active} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="m-0 font-display text-6xl font-extrabold text-forest">{storySteps[active].title}</h2>
            <p className="mt-6 max-w-md text-xl">{storySteps[active].text}</p>
          </motion.div>
          <div className="my-8 flex gap-2">
            {storySteps.map((step, index) => (
              <span key={step.title} className={`h-1 w-11 rounded ${index === active ? "bg-forest" : "bg-sage"}`} />
            ))}
          </div>
          <Link to="/products/1" className="inline-block rounded-full bg-forest px-8 py-4 font-semibold text-cream no-underline">
            View headphone
          </Link>
        </div>
      </div>
    </section>
  );
}
