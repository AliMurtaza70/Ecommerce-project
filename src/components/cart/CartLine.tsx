import React from "react";
import { useCart } from "../../context/CartContext.tsx";
import type { CartItem } from "../../context/CartContext.tsx";

const step = "h-10 w-10 cursor-pointer border-0 bg-transparent text-lg";

export default function CartLine({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <li className="flex gap-4 py-5">
      <img src={item.img} alt="" className="h-24 w-24 rounded-2xl bg-sand object-contain p-2" />
      <div className="flex-1">
        <div className="flex justify-between font-semibold">
          <span>{item.title}</span>
          <span>${item.price * item.quantity}</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center rounded-full border border-sage">
            <button type="button" aria-label="Decrease" className={step} onClick={() => updateQuantity(item.id, item.quantity - 1)}>
              −
            </button>
            <span className="w-6 text-center">{item.quantity}</span>
            <button type="button" aria-label="Increase" className={step} onClick={() => updateQuantity(item.id, item.quantity + 1)}>
              +
            </button>
          </div>
          <button type="button" className="cursor-pointer border-0 bg-transparent underline" onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
