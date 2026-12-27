import { Box, Container } from "@mui/material";
import React, { useEffect, useState } from "react";
import DashboardLayout from "../dashboard/layout.tsx";
import Brands from "./components/brands/Brands.tsx";
import NewArrivals from "./NewArrivals.tsx";
import ShopCollection from "./ShopCollection.tsx";
import SellingProducts from "./SellingProducts.tsx";
import Sale from "./Sale.tsx";
import Footer from "./Footer.tsx";
import Marquee from "../../components/marquee/Marquee.tsx";

const styles = {
  container: {
    maxWidth: { lg: "1120px" },
    margin: "auto",
    padding: "0 !important",
  },
};
export default function Page() {
  const [newProductsData, setNewProductsData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/data/products.json");
        const data = await response.json();
        setNewProductsData(data);
      } catch (error) {
        console.log("Error in fetching", error);
      }
    };
    fetchData();
  }, []);

  if (!newProductsData) {
    return <Box>Loading...</Box>;
  }

  return (
    <Box>
      <DashboardLayout />
      <Marquee />
      <Container sx={styles.container}>
        <Brands />
        <NewArrivals newProductsData={newProductsData} />
        <ShopCollection />
        <SellingProducts newProductsData={newProductsData} />
      </Container>
      <Sale newProductsData={newProductsData} />
      <Footer />
    </Box>
  );
}