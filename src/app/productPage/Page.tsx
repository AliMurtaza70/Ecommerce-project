import { Box, Container } from "@mui/material";
import React, { useEffect, useState } from "react";
import ProductPagelayout from "./layout.tsx";
import Footer from "../dashboard/Footer.tsx";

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
    <>
      <Container sx={styles.container}>
        <ProductPagelayout newProductsData={newProductsData} />
      </Container>
      <Footer />
    </>
  );
}
