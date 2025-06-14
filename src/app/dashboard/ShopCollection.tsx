import { Box, Typography } from "@mui/material";
import React from "react";
import EastIcon from "@mui/icons-material/East";

export default function ShopCollection() {
  const styles = {
    parentBox: {
      display: "flex",
      flexDirection: "column",
      paddingTop: "48px",
      gap: "48px",
    },
    heading: {
      fontFamily: "Poppins",
      fontSize: "40px",
      fontWeight: "bold",
    },
    boxes: {
      display: "flex",
      gap: "24px",
    },
    productBox: {
      position: "relative",
      width: "548px",
    },
    contentBox: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },
    productHeading: {
      fontSize: "34px",
      fontFamily: "Poppins",
    },
    productDesc: {
      width: "max-content",
      fontFamily: "Poppins",
      fontSize: "16px",
      borderBottom: "1px solid black",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      cursor: "pointer",
    },
    rightBoxes: {
      display: "flex",
      flexDirection: "column",
      gap: "24px",
    },
  };
  const productData = [
    { id: 1, img: '/icons/third-sec2.png', title: "Earbuds" },
    { id: 2, img: '/icons/third-sec3.png', title: "Accessories" },
  ];
  return (
    <Box sx={styles.parentBox}>
      <Box>
        <Typography sx={styles.heading}>Shop Collection</Typography>
      </Box>
      <Box sx={styles.boxes}>
        <Box sx={styles.productBox}>
          <img src='/icons/third-sec.png' alt="Product Img" />
          <Box
            sx={{
              ...styles.contentBox,
              position: "absolute",
              left: "48px",
              bottom: "48px",
            }}
          >
            <Typography sx={styles.productHeading}>HeadBand</Typography>
            <Typography sx={styles.productDesc}>
              Collection <EastIcon />
            </Typography>
          </Box>
        </Box>
        <Box sx={styles.rightBoxes}>
          {productData.map((product) => (
            <Box key={product.id} sx={styles.productBox}>
              <img src={product.img} alt="Product Img" />
              <Box
                sx={{
                  ...styles.contentBox,
                  position: "absolute",
                  left: "32px",
                  bottom: "40px",
                }}
              >
                <Typography sx={styles.productHeading}>
                  {product.title}
                </Typography>
                <Typography sx={styles.productDesc}>
                  Collection <EastIcon />
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
