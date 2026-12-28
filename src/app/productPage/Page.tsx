import React from "react";
import Navbar from "../../components/navbar/Navbar.tsx";
import ProductGrid from "../../components/product/ProductGrid.tsx";
import Footer from "../dashboard/Footer.tsx";

export default function ProductPage() {
  return (
    <>
      <Navbar />
      <ProductGrid />
      <Footer />
    </>
  );
}
