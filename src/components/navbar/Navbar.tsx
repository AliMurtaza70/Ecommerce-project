import { Box, Typography } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const listItemData = [
    { id: 1, label: "Home", to: "/" },
    { id: 2, label: "Products", to: "/products" },
    { id: 3, label: "Cart", to: "/cart" },
  ];
  const iconsData = [
    { id: 1, src: '/icons/search.png', alt: "User" },
    { id: 2, src: '/icons/user.png', alt: "Search" },
    { id: 3, src: '/icons/cart.png', alt: "Cart" },
    { id: 4, src: '/icons/setting.png', alt: "Settings" },
  ];
  const styles = {
    appBar: {
      width: "100%",
    },
    appBarContent: {
      py: "18px",
      maxWidth: "1120px",
      margin: "auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    logo: {
      fontFamily: "Poppins",
      fontSize: "24px",
      fontWeight: "medium",
      lineHeight: "24px",
    },
    listItems: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "40px",
    },
    list: {
      fontFamily: "Poppins",
      fontSize: "14px",
      fontWeight: "medium",
    },
    link: {
      textDecoration: "none",
      color: "black",
    },
    icons: {
      display: "flex",
      gap: "16px",
    },
  };

  return (
    <Box sx={styles.appBar}>
      <Box sx={styles.appBarContent}>
        <Typography sx={styles.logo}>3legant.</Typography>
        <Box sx={styles.listItems}>
          {listItemData.map((list) => (
            <Link to={list.to} key={list.id} style={styles.link}>
              <Typography sx={styles.list}>{list.label}</Typography>
            </Link>
          ))}
        </Box>
        <Box sx={styles.icons}>
          {iconsData.map((icon) => (
            <img
              key={icon.id}
              src={icon.src}
              alt={icon.alt}
              style={{ cursor: "pointer" }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
