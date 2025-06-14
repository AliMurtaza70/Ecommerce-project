import { Box } from "@mui/material";
import React from "react";

export default function Brands() {
  const brandsData = [
    { id: 1, src: "/icons/logo 01.png" },
    { id: 2, src: "/icons/logo 02.png" },
    { id: 3, src: "/icons/logo 03.png" },
    { id: 4, src: "/icons/logo 04.png" },
    { id: 5, src: "/icons/logo 05.png" },
    { id: 6, src: "/icons/logo 6.png" },
  ];
  return (
    <Box
      sx={{
        margin: "0 auto",
        gap: "24px",
        py: "40px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {brandsData.map((brand) => (
        <img key={brand.id} src={brand.src} alt="logoipsum" />
      ))}
    </Box>
  );
}
