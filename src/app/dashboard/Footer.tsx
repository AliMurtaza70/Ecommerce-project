import React from "react";
import { Link } from "react-router-dom";
import { shopLinks } from "../../data/shopLinks.ts";

const columns = [
  {
    title: "Shop",
    links: [{ label: "All", to: "/products" }, ...shopLinks.slice(1)],
  },
  {
    title: "Explore",
    links: [
      { label: "Features", to: "/#features" },
      { label: "Halo Forest offer", to: "/#offer" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 w-full bg-forest text-cream md:mt-24">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <p className="m-0 font-display text-7xl font-extrabold md:text-9xl">Sonora</p>
            <p className="text-sage">Headphones and earbuds for everyday listening.</p>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <p className="m-0 font-semibold text-sage">{column.title}</p>
              {column.links.map((link) => (
                <Link key={link.label} to={link.to} className="text-cream no-underline hover:underline">
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <p className="mb-0 mt-12 border-t border-sage/30 pt-6 text-sm text-sage">
          Demo store. No real orders or payments.
        </p>
      </div>
    </footer>
  );
}