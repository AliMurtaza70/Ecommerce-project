import { Box, Button, Typography } from "@mui/material";
import React from "react";
import Navbar from "../../components/navbar/Navbar.tsx";

export default function DashboardLayout() {
  const styles = {
    front: {
      width: "100%",
      height: "100vh",
      backgroundSize: "cover",
      backgroundImage: `url(/icons/bg.png)`,
      backgroundRepeat: "no-repeat",
      backgroundPosition: "top",
    },
    textparentBox: {
      margin: "0 auto",
      width: "100%",
      maxWidth: "1120px",
      display: "flex",
      height: "calc(100vh - 60px)",
      justifyContent: "flex-end",
      alignItems: "center",
    },
    textBox: {
      width: "538px",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
    heading: {
      fontSize: "76px",
      fontFamily: "Poppins",
      lineHeight: "84px",
      fontWeight: "medium",
    },
    paragraph: {
      fontSize: "20px",
      fontWeight: "Regular",
      fontFamily: "Poppins",
    },
    button: {
      color: "white",
      backgroundColor: "black",
      width: "234px",
      py: "16px",
      marginTop: "20px",
      borderRadius: "8px",
    },
  };
  return (
    <Box sx={styles.front}>
      <Navbar />
      <Box sx={styles.textparentBox}>
        <Box sx={styles.textBox}>
          <Typography sx={{ ...styles.heading, color: "black" }}>
            Listen to
            <Box
              component="span"
              sx={{
                ...styles.heading,
                color: "#377DFF",
                display: "inline-block",
              }}
            >
              the amazing
            </Box>
            music sound.
          </Typography>
          <Typography sx={styles.paragraph}>
            Experience music like never before
          </Typography>
          <Button sx={styles.button} variant="contained">
            Shopping Now
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
