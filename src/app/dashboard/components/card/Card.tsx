import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useCart } from "../../../../context/CartContext.tsx";

export default function Card({ data, variant = "small" }) {
  const { addItem } = useCart();
  const [isActive, setIsActive] = useState(false);
  const [hasLifestyle, setHasLifestyle] = useState(false);

  const isRow = variant === "medium";
  // Touch screens cannot hover, so the button stays visible there
  const showButton = isActive || window.matchMedia("(hover: none)").matches;
  const lifestyleImg = `/icons/life${String(data.id).padStart(2, "0")}.jpg`;
  const productUrl = `/products/${data.id}`;

  const handleQuickAdd = () => {
    const { id, title, price, img } = data;
    addItem({ id, title, price, img, quantity: 1 });
  };

  return (
    <motion.article
      className={`flex gap-3 ${isRow ? "w-full" : "w-64 shrink-0 flex-col"}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: ((data.id - 1) % 4) * 0.1 }}
    >
      <div
        className="relative w-64 shrink-0 self-start overflow-hidden rounded-2xl bg-[#f3f4f6]"
        onMouseEnter={() => setIsActive(true)}
        onMouseLeave={() => setIsActive(false)}
        onFocus={() => setIsActive(true)}
        onBlur={() => setIsActive(false)}
      >
        <Link to={productUrl}>
          <img
            src={data.img}
            alt={data.title}
            className="block aspect-[3/4] w-full object-cover"
          />
          <img
            src={lifestyleImg}
            alt=""
            onLoad={() => setHasLifestyle(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              isActive && hasLifestyle ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        {data.imgIcon && (
          <span className="absolute left-4 top-4 rounded bg-white px-3 py-1 text-xs font-bold">
            {data.imgIcon}
          </span>
        )}

        <motion.button
          type="button"
          onClick={handleQuickAdd}
          className="absolute inset-x-4 bottom-4 cursor-pointer rounded-full border-0 bg-black py-3 text-sm font-medium text-white"
          initial={false}
          animate={{ y: showButton ? 0 : 70, opacity: showButton ? 1 : 0 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          Quick add
        </motion.button>
      </div>

      <div className="flex flex-col gap-1">
        <Link to={productUrl} className="font-semibold text-black no-underline">
          {data.title}
        </Link>
        <span className="text-sm text-neutral-500">{data.desc}</span>
        {variant !== "small" && (
          <p className="m-0 line-clamp-4 max-w-64 text-sm text-neutral-500">
            {data.about}
          </p>
        )}
        <span className="font-semibold">${data.price}</span>
      </div>
    </motion.article>
  );
}