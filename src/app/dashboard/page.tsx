import React from "react";
import DashboardLayout from "./layout.tsx";
import Footer from "./Footer.tsx";
import Marquee from "../../components/marquee/Marquee.tsx";
import ProductGrid from "../../components/product/ProductGrid.tsx";
import ScrollStory from "../../components/home/ScrollStory.tsx";
import FindYourMatch from "../../components/home/FindYourMatch.tsx";
import Promo from "../../components/home/Promo.tsx";

export default function Page() {
  return (
    <>
      <DashboardLayout />
      <Marquee />
      <ScrollStory />
      <ProductGrid />
      <FindYourMatch />
      <Promo />
      <Footer />
    </>
  );
}
