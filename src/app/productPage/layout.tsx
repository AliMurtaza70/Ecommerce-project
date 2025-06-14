import {
  Box,
  FormControl,
  MenuItem,
  Select,
  Typography,
  Grid,
  IconButton,
} from "@mui/material";
import React, { useState } from "react";
import Navbar from "../../components/navbar/Navbar.tsx";
import WindowIcon from "@mui/icons-material/Window";
import ViewStreamIcon from "@mui/icons-material/ViewStream";
import Card from "../dashboard/components/card/Card.tsx";

const styles = {
  upperBox: {
    height: "390px",
    backgroundImage: "url(/icons/productsbg.png)",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: " column",
    gap: "24px",
  },
  upperHeading: {
    fontSize: "54px",
    fontWeight: "500",
    fontFamily: "Poppins",
  },
  uppertitle: {
    fontSize: "20px",
    fontFamily: "Poppins",
  },
  optionsBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    margin: "60px 0 40px 0",
  },
  formControl: {
    borderRadius: "8px",
    "& .MuiSelect-select": {
      padding: "12px 16px",
    },
  },
  buttonsBox: {
    display: "flex",
    alignItems: "center",
  },
  icon: {
    width: "18px",
    height: "18px",
  },
  iconBox: {
    padding: "8px 14px",
    backgroundColor: "#E8ECEF",
    borderRadius: "0",
  },
};
export default function ProductPagelayout({ newProductsData }) {
  const buttons = [
    { id: 1, icon: <WindowIcon sx={styles.icon} />, view: "four" },
    { id: 2, icon: <WindowIcon sx={styles.icon} />, view: "two" },
    { id: 3, icon: <ViewStreamIcon sx={styles.icon} />, view: "one" },
  ];
  const sortOptions = ["All", "HeadPhones", "Airbuds", "Accessories"];
  const [category, setCategory] = useState("All");
  const [view, setView] = useState("four");

  const handleChange = (view) => {
    setView(view);
  };
  const gridColumns = view === "four" ? 3 : view === "two" ? 6 : 12;
  const cardVariant =
    view === "four" ? "small" : view === "two" ? "medium" : "large";

  const filteredProducts = newProductsData.products.filter((product) =>
    category === "All" ? true : product.type === category
  );

  return (
    <>
      <Navbar />
      <Box sx={styles.upperBox}>
        <Typography sx={styles.upperHeading}>Shop Now</Typography>
        <Typography sx={styles.uppertitle}>
          Let’s design the place you always imagined.
        </Typography>
      </Box>
      <Box sx={styles.optionsBar}>
        <FormControl sx={{ width: "200px" }} variant="outlined">
          <Select
            sx={styles.formControl}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {sortOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Box sx={styles.buttonsBox}>
          {buttons.map((button) => (
            <IconButton
              onClick={() => handleChange(button.view)}
              sx={{
                ...styles.iconBox,
                color: view === button.view ? "#000000" : "#808080",
                backgroundColor: view === button.view ? "#E8ECEF" : "white",
              }}
              key={button.id}
            >
              {button.icon}
            </IconButton>
          ))}
        </Box>
      </Box>
      <Box>
        <Grid
          container
          spacing={3}
          sx={{
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
            ml: 0,
            mb:'120px'
          }}
        >
          {filteredProducts.map((data) => (
            <Grid
              key={data.id}
              item
              xs={12}
              sm={6}
              md={gridColumns}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Card data={data} variant={cardVariant} isHomePage={false} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}
