import React from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../../data/products.ts";
import ProductCard from "./ProductCard.tsx";

const filters = [
  { label: "All", value: null },
  { label: "Headphones", value: "headphones" },
  { label: "Earbuds", value: "earbuds" },
];

export default function ProductGrid() {
  // The filter lives in the URL, so navbar links can set it
  const [searchParams, setSearchParams] = useSearchParams();
  const type = searchParams.get("type");
  const visible = type ? products.filter((product) => product.category === type) : products;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h2 className="m-0 font-display text-4xl font-extrabold text-forest md:text-6xl">
          Find your sound
        </h2>
        <div className="flex gap-2">
          {filters.map((filter) => (
            <button
              key={filter.label}
              type="button"
              aria-pressed={type === filter.value}
              onClick={() => setSearchParams(filter.value ? { type: filter.value } : {})}
              className={`cursor-pointer rounded-full border border-forest/30 px-5 py-2.5 font-semibold ${
                type === filter.value ? "bg-forest text-cream" : "bg-transparent text-ink"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-6">
        {visible.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
