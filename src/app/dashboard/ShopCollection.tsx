import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const collections = [
  {
    title: "Headphones",
    img: "/icons/third-sec.png",
    size: "md:row-span-2",
    position: "object-center",
  },
  {
    title: "Earbuds",
    img: "/icons/third-sec2.png",
    size: "",
    position: "object-right",
  },
  {
    title: "Accessories",
    img: "/icons/third-sec3.png",
    size: "",
    position: "object-right",
  },
];

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const tile = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function ShopCollection() {
  return (
    <section className="px-5 pt-16">
      <h2 className="m-0 mb-8 text-4xl font-semibold tracking-tight">
        Shop collection
      </h2>

      <motion.div
        className="grid auto-rows-[280px] gap-4 md:grid-cols-2"
        variants={grid}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {collections.map((item) => (
          <motion.div key={item.title} variants={tile} className={item.size}>
            <Link
              to="/products"
              className="group relative block h-full overflow-hidden rounded-3xl bg-[#f3f4f6] text-black"
            >
              <img
                src={item.img}
                alt={item.title}
                className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${item.position}`}
              />
              <div className="absolute bottom-6 left-6">
                <h3 className="m-0 text-3xl font-medium">{item.title}</h3>
                <span className="text-sm underline underline-offset-4">
                  Shop now →
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}