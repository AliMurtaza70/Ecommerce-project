import React from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar.tsx";
import Footer from "../dashboard/Footer.tsx";
import OrderSummary from "./OrderSummary.tsx";

export default function OrderPlaced() {
  const { state } = useLocation();

  // Opened directly, with no order to show
  if (!state) return <Navigate to="/" replace />;

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="font-display text-5xl font-extrabold text-forest">Order placed</h1>
        <p>Thank you. This is a demo store, so nothing will be charged or shipped.</p>
        <div className="mb-8 text-left">
          <OrderSummary {...state} />
        </div>
        <Link to="/products" className="inline-block rounded-full bg-forest px-8 py-4 font-semibold text-cream no-underline">
          Continue shopping
        </Link>
      </main>
      <Footer />
    </>
  );
}
