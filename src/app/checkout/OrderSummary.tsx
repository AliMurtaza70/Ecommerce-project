import React from "react";
import type { CartItem } from "../../context/CartContext.tsx";

interface Props {
  items: CartItem[];
  shipping: number;
  total: number;
}

export default function OrderSummary({ items, shipping, total }: Props) {
  return (
    <section className="rounded-[20px] bg-sand p-6">
      <h2 className="mt-0 font-display text-2xl font-extrabold text-forest">Order summary</h2>
      {items.map((item) => (
        <div key={item.id} className="flex justify-between py-2">
          <span>
            {item.title} × {item.quantity}
          </span>
          <span>${item.price * item.quantity}</span>
        </div>
      ))}
      <div className="flex justify-between border-t border-ink/10 py-2">
        <span>Shipping</span>
        <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
      </div>
      <div className="flex justify-between text-xl font-semibold">
        <span>Total</span>
        <span>${total}</span>
      </div>
    </section>
  );
}
