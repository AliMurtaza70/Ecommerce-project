import { Box, IconButton, Typography } from "@mui/material";
import React, { useState } from "react";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import Card from "./components/card/Card.tsx";

const styles = {
  parentBox: {
    py: "48px",
    display: "flex",
    flexDirection: "column",
    gap: "48px",
  },
  contentBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: "10px",
  },
  contentHeading: {
    fontFamily: "Poppins",
    fontSize: "40px",
    fontWeight: "bold",
  },
  cardsBox: {
    width: "100%",
    display: "flex",
    gap: "24px",
    alignItems: "center",
    overflowX: "hidden",
  },
  buttonsBox: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },
  iconsButtons: {
    padding: 0,
    minWidth: 0,
  },
  icon: {
    color: "black",
    margin: "0 !important",
  },
};

export default function NewArrivals({ newProductsData }) {
  const [startIndex, setStartIndex] = useState(0);

  const cardsToShow = 4;
  const handleNext = () => {
    setStartIndex((prevIndex) =>
      prevIndex + 1 + cardsToShow > newProductsData.products.length
        ? prevIndex
        : prevIndex + 1
    );
  };

  const handlePrev = () => {
    setStartIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : 0));
  };

  return (
    <>
      <Box sx={styles.parentBox}>
        <Box sx={styles.contentBox}>
          <Typography sx={styles.contentHeading}>New Arrivals</Typography>
          <Box sx={styles.buttonsBox}>
            <IconButton sx={styles.iconsButtons} onClick={handlePrev}>
              <KeyboardArrowLeftIcon sx={styles.icon} />
            </IconButton>
            <IconButton sx={styles.iconsButtons} onClick={handleNext}>
              <KeyboardArrowRightIcon sx={styles.icon} />
            </IconButton>
          </Box>
        </Box>
        <Box sx={styles.cardsBox}>
          {newProductsData.products
            .slice(startIndex, startIndex + cardsToShow)
            .map((data) => (
              <Card key={data.id} data={data} isHomePage={true} />
            ))}
        </Box>
      </Box>
    </>
  );
}
