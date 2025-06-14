import { Box, Button, Typography } from "@mui/material";
import React from "react";

const styles = {
  sideContent: {
    boxSizing: "border-box",
    width: "50%",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    justifyContent: "center",
    paddingLeft: "72px",
    backgroundColor: "rgba(255, 171, 0, 0.4)",
  },
  contentBox: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  title: {
    fontSize: "16px",
    fontWeight: "bold",
    color: "#377DFF",
    fontFamily: "Poppins",
  },
  heading: {
    fontSize: "40px",
    fontFamily: "Poppins",
    letterSpacing: "-0.4px",
    color: "black",
  },
  desc: {
    fontSize: "20px",
    fontFamily: "Poppins",
  },
  offer: {
    fontSize: "16px",
    fontFamily: "Poppins",
  },
  offerBox: {
    display: "flex",
    gap: "12px",
    flexDirection: "column",
  },
  dateBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  offerTime: {
    width: "60px",
    height: "60px",
    textAlign: "center",
    backgroundColor: "white",
  },
  date: {
    fontSize: "34px",
    fontFamily: "Poppins",
  },
  aboutDate: {
    fontSize: "12px",
    fontFamily: "Poppins",
  },
  boxes: {
    display: "flex",
    gap: "20px",
  },
  button: {
    color: "white",
    backgroundColor: "black",
    width: "154px",
    py: "8px",
    borderRadius: "8px",
  },
};

export default function Sale({ newProductsData }) {
  const dateData =
    newProductsData && newProductsData.dateData ? newProductsData.dateData : [];
  return (
    <Box sx={{ width: "100%", display: "flex" }}>
        <img src='/icons/person.png' width="50%" height="532px" />
      <Box sx={styles.sideContent}>
        <Box sx={styles.contentBox}>
          <Typography sx={styles.title}>Promotion</Typography>
          <Typography sx={styles.heading}>Hurry up! 40% OFF</Typography>
          <Typography sx={styles.desc}>
            Thousands of high tech are waiting for you
          </Typography>
        </Box>
        <Box sx={styles.offerBox}>
          <Typography sx={styles.offer}>Offer expires in:</Typography>
          <Box sx={styles.boxes}>
            {dateData.map((date) => (
              <Box sx={styles.dateBox} key={date.id}>
                <Box sx={styles.offerTime}>
                  <Typography sx={styles.date}>{date.date}</Typography>
                </Box>
                <Typography sx={styles.aboutDate}>{date.about}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
        <Button sx={styles.button} variant="contained">
          Shop Now
        </Button>
      </Box>
    </Box>
  );
}
