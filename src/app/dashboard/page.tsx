import React from "react";
import DashboardLayout from "./layout.tsx";
import Footer from "./Footer.tsx";
import Marquee from "../../components/marquee/Marquee.tsx";
import ProductGrid from "../../components/product/ProductGrid.tsx";

export default function Page() {
  return (
    <>
      <DashboardLayout />
      <Marquee />
      <ProductGrid />
      <Footer />
    </>
  );
}
