import React from "react";
import { Link } from "react-router-dom";

export default function Promo() {
  return (
    <section id="offer" className="relative overflow-hidden bg-[#d6b696]">
      {/* Phones: text above the photo. Desktop: text over its empty left side */}
      <div className="relative z-10 px-6 pt-14 md:absolute md:inset-y-0 md:left-0 md:flex md:flex-col md:justify-center md:px-[7vw] md:pt-0">
        <h2 className="m-0 font-display text-5xl font-extrabold leading-none text-forest md:text-[5vw]">
          Sound that
          <br />
          stays with you
        </h2>
        <p className="my-5 text-lg">Halo Forest over-ear headphones, $299</p>
        <Link to="/products/2" className="inline-block self-start rounded-full bg-forest px-8 py-4 font-semibold text-cream no-underline">
          Shop Halo Forest
        </Link>
      </div>

      <picture>
        <source media="(min-width: 768px)" srcSet="/assets/promo/promo-desktop-photo.webp" />
        <img
          src="/assets/promo/promo-mobile-photo.webp"
          alt="Man wearing Halo Forest headphones"
          loading="lazy"
          className="block w-full max-md:[mask-image:linear-gradient(transparent,black_20%)]"
        />
      </picture>
    </section>
  );
}
