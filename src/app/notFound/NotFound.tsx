import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar.tsx";
import Footer from "../dashboard/Footer.tsx";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-extrabold text-forest md:text-6xl">
          We couldn’t find that
        </h1>
        <p className="mb-8">The page or product may have moved.</p>
        <Link to="/products" className="inline-block rounded-full bg-forest px-8 py-4 font-semibold text-cream no-underline">
          Back to shop
        </Link>
      </main>
      <Footer />
    </>
  );
}
