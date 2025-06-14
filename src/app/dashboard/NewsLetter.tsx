import { Box, Button, TextField, Typography } from "@mui/material";
import React from "react";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

const styles = {
  main: {
    width: "100%",
    height: "420px",
    backgroundImage: `url(/icons/newletterbg.png)`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    gap: "8px",
  },
  heading: {
    fontSize: "40px",
    fontFamily: "Poppins",
    letterSpacing: "0.4px",
    fontWeight: "500",
  },
  title: {
    fontSize: "18px",
    fontFamily: "Poppins",
  },
  textField: {
    "& .MuiInputBase-input::placeholder": {
      color: "#6C7275",
      fontFamily: "Poppins",
    },
    "& .MuiInputBase-input": {
      paddingLeft: "32px",
      py: "14.6px",
    },
  },
  button: {
    position: "absolute",
    top: "12px",
    right: "0",
    textTransform: "none",
    color: "#6C7275",
  },
};

export default function NewsLetter() {
  return (
    <Box sx={styles.main}>
      <Typography sx={styles.heading}>Join Our Newsletter</Typography>
      <Typography sx={styles.title}>
        Sign up for deals, new products and promotions
      </Typography>
      <Box
        sx={{
          marginTop: "24px",
          width: "490px",
          position: "relative",
        }}
      >
        <MailOutlineIcon
          sx={{
            top: "14px",
            left: "0",
            position: "absolute",
          }}
        />
        <TextField
          fullWidth
          variant="standard"
          placeholder="Email Address"
          sx={styles.textField}
        />
        <Button variant="text" sx={styles.button}>
          Sign Up
        </Button>
      </Box>
    </Box>
  );
}
