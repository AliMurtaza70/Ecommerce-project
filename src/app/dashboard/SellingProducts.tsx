import { Box, Typography } from "@mui/material";
import React from "react";
import Card from "./components/card/Card.tsx";


const styles = {
  parentBox: {
    padding: "48px 0 100px 0",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "48px",
  },
  heading: {
    fontFamily: "Poppins",
    fontSize: "40px",
    fontWeight: "bold",
  },
  cards: {
    display: "flex",
    rowGap: "48px",
    columnGap: "24px",
    flexWrap: "wrap",
  },
};
export default function SellingProducts({newProductsData}) {
  return (
    <>
      <Box sx={styles.parentBox}>
        <Box>
          <Typography sx={styles.heading}>Best Sellers</Typography>
        </Box>
        <Box sx={styles.cards}>
          {newProductsData.products.map((data) => (
            <Card key={data.id} data={data} isHomePage={true} />
          ))}
        </Box>
      </Box>
    </>
  );
}
