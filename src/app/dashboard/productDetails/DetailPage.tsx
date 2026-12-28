import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../../../components/navbar/Navbar.tsx";
import ProductCard from "../../../components/product/ProductCard.tsx";
import { useCart } from "../../../context/CartContext.tsx";
import { products, sharedSpecs } from "../../../data/products.ts";
import NotFound from "../../notFound/NotFound.tsx";
import Footer from "../Footer.tsx";

// Only Halo comes in two colours
const haloColours = [
  { id: 1, name: "Cream", swatch: "bg-[#ece3d8]" },
  { id: 2, name: "Forest", swatch: "bg-forest" },
];

export default function DetailPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const product = products.find((item) => String(item.id) === id);

  useEffect(() => {
    setQuantity(1);
  }, [id]);

  if (!product) return <NotFound />;

  const colour = haloColours.find((item) => item.id === product.id);
  const related = products
    .filter(
      (item) =>
        item.id !== product.id && !(colour && item.title.startsWith("Halo")),
    )
    .slice(0, 3);
  const specs = [
    ["Battery", `Up to ${product.specs.battery}`],
    ["Noise cancelling", product.specs.noiseCancelling],
    ["Weight", product.specs.weight],
    ["Water rating", product.specs.waterRating],
    ["Charging", sharedSpecs.charging],
    ["Bluetooth", sharedSpecs.bluetooth],
  ].filter(([, value]) => value);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-6 md:px-8">
        <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
          <div className="rounded-[20px] bg-sand p-8">
            <img
              src={product.img}
              alt={product.title}
              className="h-72 w-full object-contain md:h-[520px]"
            />
          </div>

          <div>
            <h1 className="m-0 font-display text-6xl font-extrabold text-forest">
              {product.title}
            </h1>
            <p className="text-ink/60">{product.type}</p>
            <p className="text-2xl font-semibold">${product.price}</p>

            {colour && (
              <>
                <p className="mb-2">Colour: {colour.name}</p>
                <div className="flex gap-3">
                  {haloColours.map((item) => (
                    <Link
                      key={item.id}
                      to={`/products/${item.id}`}
                      aria-label={item.name}
                      className={`h-10 w-10 rounded-full ${item.swatch} ${
                        item.id === product.id
                          ? "ring-2 ring-forest ring-offset-2 ring-offset-cream"
                          : ""
                      }`}
                    />
                  ))}
                </div>
              </>
            )}

            <div className="mt-6 flex gap-3">
              <div className="flex items-center rounded-full border border-sage">
                <button
                  type="button"
                  aria-label="Decrease"
                  className="h-12 w-11 cursor-pointer"
                  onClick={() => setQuantity(Math.max(quantity - 1, 1))}
                >
                  −
                </button>
                <span className="w-6 text-center">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase"
                  className="h-12 w-11 cursor-pointer"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="flex-1 cursor-pointer rounded-full bg-forest font-semibold text-cream transition active:scale-95"
                onClick={() =>
                  addItem({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    img: product.img,
                    quantity,
                  })
                }
              >
                Add to cart
              </button>
            </div>
          </div>
        </div>

        <h2 className="mt-16 font-display text-3xl font-extrabold text-forest">
          Specifications
        </h2>
        <dl className="m-0">
          {specs.map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between border-b border-ink/10 py-3"
            >
              <dt>{label}</dt>
              <dd className="m-0 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-16 font-display text-3xl font-extrabold text-forest">
          You may also like
        </h2>
        {/* Two on phones, so no card is left alone on a row */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6 max-md:[&>*:nth-child(3)]:hidden">
          {related.map((item, index) => (
            <ProductCard key={item.id} product={item} index={index} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
