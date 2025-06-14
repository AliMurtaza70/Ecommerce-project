import { Badge, Box, Button, Typography } from "@mui/material";
import React from "react";

const styles = {
  main: {
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    padding: "80px 95px",
    justifyContent: "center",
    alignItems: "center",
    maxWidth: "65.72%",
    margin: "0 auto",
    boxShadow: "0px 32px 48px -48px rgba(18, 18, 18, 0.8)",
    gap: "40px",
  },
  messageBox: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
  },
  thanksMessage: {
    fontSize: "28px",
    fontWeight: "500",
    fontFamily: "Poppins",
    color: "#6C7275",
    lineHeight: "34px",
  },
  orderMessage: {
    fontSize: "40px",
    fontWeight: "600",
    fontFamily: "Poppins",
    lineHeight: "44px",
  },
  imagesBox: {
    width: "100%",
    display: "flex",
    gap: "40px",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  badge: {
    "& .MuiBadge-standard": {
      width: "28px",
      height: "28px",
      borderRadius: "50%",
      backgroundColor: "black",
      border: "2px solid black",
      color: "white",
    },
  },
  aboutProductBox: {
    display: "flex",
    gap: "32px",
  },
  contentBox: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  aboutText: {
    fontSize: "14px",
    fontWeight: "500",
    fontFamily: "Poppins",
    color: "#6C7275",
    lineHeight: "22px",
  },
  button: {
    backgroundColor: "black",
    color: "white",
    py: "14px",
    px:'19px',
    borderRadius: "50px",
    textTransform: "none",
  },
};
const about = [
  { id: 1, label: "Order code:" },
  { id: 2, label: "Date:" },
  { id: 3, label: "Total:" },
  { id: 4, label: "Payment method:" },
];
export default function OrderComplete({
  cartProdcut,
  calculateShippingAdjustment,
}) {
  const formatDate = (date) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return date.toLocaleDateString("en-US", options);
  };

  const generateOrderCode = () => {
    return Math.floor(Math.random() * 1000000);
  };
  const todayDate = formatDate(new Date());
  const orderCode = generateOrderCode();
  const shippingAdjustment = `$${calculateShippingAdjustment().toFixed(2)}`;

  const aboutProducts = [
    { id: 1, label: generateOrderCode() },
    { id: 2, label: todayDate },
    { id: 3, label: shippingAdjustment },
    { id: 4, label: "Credit Card" },
  ];

  return (
    <Box sx={styles.main}>
      <Box sx={styles.messageBox}>
        <Typography sx={styles.thanksMessage}>Thank you! 🎉</Typography>
        <Typography sx={styles.orderMessage}>
          Your order has been received
        </Typography>
      </Box>
      <Box sx={styles.imagesBox}>
        {cartProdcut.map((product) => (
          <Box key={product.id}>
            <Badge
              key={product.id}
              badgeContent={product.quantity}
              variant="standard"
              overlap="circular"
              sx={styles.badge}
            >
              <img
                src={product.img}
                alt={product.title}
                width="96px"
                height="112px"
              />
            </Badge>
          </Box>
        ))}
      </Box>
      <Box sx={styles.aboutProductBox}>
        <Box sx={styles.contentBox}>
          {about.map((text) => (
            <Typography sx={styles.aboutText} key={text.id}>
              {text.label}
            </Typography>
          ))}
        </Box>
        <Box sx={styles.contentBox}>
          {aboutProducts.map((text) => (
            <Typography
              sx={{ ...styles.aboutText, fontWeight: "700", color: "black" }}
              key={text.id}
            >
              {text.label}
            </Typography>
          ))}
        </Box>
      </Box>
      <Button sx={styles.button}>Purchase History</Button>
    </Box>
  );
}
