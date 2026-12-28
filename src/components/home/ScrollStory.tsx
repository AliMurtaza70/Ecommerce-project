import React from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import PinnedStory from "./PinnedStory.tsx";
import { storySteps } from "./storySteps.ts";

export default function ScrollStory() {
  const reduceMotion = useReducedMotion();

  return (
    <div id="features">
      {!reduceMotion && <PinnedStory />}

      {/* Phones and reduced motion get a simple stack */}
      <div className={`mx-auto max-w-xl px-5 py-10 ${reduceMotion ? "" : "md:hidden"}`}>
        {storySteps.map((step) => (
          <section key={step.title} className="mb-12">
            <img src={step.img} alt={step.alt} loading="lazy" className="aspect-[4/5] w-full rounded-[20px] object-cover" />
            <h2 className="mb-2 mt-6 font-display text-4xl font-extrabold text-forest">{step.title}</h2>
            <p className="m-0">{step.text}</p>
          </section>
        ))}
        <Link to="/products/1" className="block rounded-full bg-forest py-4 text-center font-semibold text-cream no-underline">
          View headphone
        </Link>
      </div>
    </div>
  );
}
