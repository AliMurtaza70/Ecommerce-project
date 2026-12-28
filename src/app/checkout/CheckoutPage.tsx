import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar.tsx";
import { useCart } from "../../context/CartContext.tsx";
import { FREE_SHIPPING_FROM, SHIPPING_COST } from "../../data/shipping.ts";
import Footer from "../dashboard/Footer.tsx";
import OrderSummary from "./OrderSummary.tsx";

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "address", label: "Address", type: "text", autoComplete: "street-address" },
  { name: "city", label: "City", type: "text", autoComplete: "address-level2" },
];

const getError = (name: string, value: string) => {
  if (!value.trim()) return "This field is required.";
  if (name === "email" && !/^\S+@\S+\.\S+$/.test(value)) return "Enter a valid email address.";
  if (name === "phone" && value.replace(/\D/g, "").length < 7) return "Enter a valid phone number.";
  return "";
};

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;

  const placeOrder = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found: Record<string, string> = {};
    fields.forEach(({ name }) => {
      const error = getError(name, String(data.get(name)));
      if (error) found[name] = error;
    });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    navigate("/order-placed", { state: { items, shipping, total: subtotal + shipping } });
    clearCart();
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <h1 className="font-display text-5xl font-extrabold text-forest">Checkout</h1>

        {items.length === 0 ? (
          <p>Your cart is empty. Add a product to check out.</p>
        ) : (
          <div className="flex flex-col-reverse gap-10 md:grid md:grid-cols-[1.5fr_1fr] md:items-start">
            <form noValidate onSubmit={placeOrder} className="flex flex-col gap-4">
              {fields.map((field) => (
                <label key={field.name} className="flex flex-col gap-1 font-semibold">
                  {field.label}
                  <input
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    aria-invalid={Boolean(errors[field.name])}
                    className="rounded-[10px] border border-sage bg-white/60 p-3 font-normal aria-[invalid=true]:border-red-700"
                  />
                  {errors[field.name] && (
                    <span className="text-sm font-normal text-red-700">{errors[field.name]}</span>
                  )}
                </label>
              ))}
              <p className="m-0 rounded-[10px] border-2 border-forest p-3 font-semibold">
                Cash on delivery (demo)
              </p>
              <button type="submit" className="cursor-pointer rounded-full bg-forest py-4 font-semibold text-cream transition active:scale-95">
                Place order
              </button>
            </form>

            <OrderSummary items={items} shipping={shipping} total={subtotal + shipping} />
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
