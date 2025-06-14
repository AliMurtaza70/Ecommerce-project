import { Box, colors, IconButton, Typography } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";

const styles = {
  main: {
    backgroundColor: "black",
    width: "100%",
    paddingTop: "80px",
    paddingBottom: "32px",
  },
  contentBox: {
    width: "100%",
    maxWidth: "1120px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "49px",
  },
  upperColumn: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  upperLeftSide: {
    display: "flex",
    alignItems: "center",
    gap: "32px",
  },
  logo: {
    fontFamily: "Poppins",
    fontSize: "24px",
    fontWeight: "medium",
    lineHeight: "24px",
    color: "white",
  },
  storeText: {
    fontFamily: "Poppins",
    fontSize: "14px",
    color: "white",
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
    color: "white",
  },
  link: {
    textDecoration: "none",
    color: "white",
  },
  bottomBox: {
    borderTop: "1px solid #6C7275",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 0 20px 0",
  },
  bottomLeft: {
    display: "flex",
    alignItems: "center",
    gap: "28px",
  },
  copyRightText: {
    fontSize: "12px",
    fontFamily: "Poppins",
    color: "#E8ECEF",
  },
  bottomListText: {
    fontSize: "12px",
    fontFamily: "Poppins",
    fontWeight: "500",
    color: "white",
  },
  bottomRight: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
  },
  icon: {
    color: "white",
  },
};

const listItemData = [
  { id: 1, label: "Home", to: "/" },
  { id: 2, label: "Shop", to: "/shop" },
  { id: 3, label: "Products", to: "/products" },
  { id: 4, label: "Blog", to: "/blog" },
  { id: 5, label: "Contact Us", to: "/Contact-us" },
];
const IconsData = [
  { id: 1, label: <InstagramIcon sx={styles.icon} /> },
  { id: 2, label: <FacebookIcon sx={styles.icon} /> },
  { id: 3, label: <YouTubeIcon sx={styles.icon} /> },
];

export default function Footer() {
  return (
    <Box sx={styles.main}>
      <Box sx={styles.contentBox}>
        <Box sx={styles.upperColumn}>
          <Box sx={styles.upperLeftSide}>
            <Typography sx={styles.logo}>3legant.</Typography>
            <Typography sx={{ color: "#6C7275" }}>|</Typography>
            <Typography sx={styles.storeText}>Headphone Store</Typography>
          </Box>
          <Box sx={styles.listItems}>
            {listItemData.map((list) => (
              <Link to={list.to} key={list.id} style={styles.link}>
                <Typography sx={styles.list}>{list.label}</Typography>
              </Link>
            ))}
          </Box>
        </Box>
        <Box sx={styles.bottomBox}>
          <Box sx={styles.bottomLeft}>
            <Typography sx={styles.copyRightText}>
              Copyright © 2023 3legant. All rights reserved
            </Typography>
            <Typography sx={styles.bottomListText}>Privacy Policy</Typography>
            <Typography sx={styles.bottomListText}>Terms of Use</Typography>
          </Box>
          <Box sx={styles.bottomRight}>
            {IconsData.map((icon) => (
              <IconButton key={icon.id}>{icon.label}</IconButton>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
