import {
  Box,
  Button,
  FormControlLabel,
  FormGroup,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import ProductBox from "./ProductBox.tsx";
import { ProjectDetails } from "../../Cart.tsx";

const styles = {
  main: {
    width: "100%",
    marginTop: "40px",
    display: "flex",
    gap: "64px",
  },
  leftSideBox: {
    width: "57.42%",
  },
  leftSideHeader: {
    display: "flex",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: "23px",
    borderBottom: "3px solid #6C7275",
  },
  listItemBox: {
    display: "flex",
    gap: "74.5px",
    alignItems: "center",
  },
  headerListItem: {
    lineHeight: "26px",
    fontSize: "16px",
    fontWeight: "600",
    fontFamily: "Poppins",
    color: "#121212",
  },
  productslist: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
  },
  rightSideBox: {
    height: "max-content",
    width: "32.42%",
    border: "1px solid #6C7275",
    borderRadius: "6px",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  rightSideTitle: {
    fontSize: "20px",
    fontFamily: "Poppins",
    fontWeight: "600",
    lineHeight: "28px",
  },
  formGroup: {
    marginTop: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  formControlLabel: {
    border: "1px solid #141718",
    padding: "13px 16px",
    color: "#757575",
    borderRadius: "4px",
    backgroundColor: "white",
    display: "flex",
    alignItems: "center",
    m: "0",
    "& .MuiFormControlLabel-label": {
      width: "100%",
    },
  },
  formCheckBox: {
    marginRight: "12px",
    width: "15px",
    height: "15px",
    padding: "0",
    "&.Mui-checked": {
      color: "black",
    },
  },
  label: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  about: {
    fontSize: "16px",
    fontFamily: "Poppins",
    lineHeight: "26px",
    color: "#141718",
  },
  selectedLabel: {
    backgroundColor: "#F3F5F7",
  },
  pricesBoxes: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    py: "11px",
  },
  subtotal: {
    fontSize: "16px",
    fontWeight: "500",
    fontFamily: "Poppins",
  },
  total: {
    fontSize: "20px",
    fontWeight: "600",
    fontFamily: "Poppins",
  },
  button: {
    backgroundColor: "black",
    color: "white",
    py: "14px",
    borderRadius: "8px",
    textTransform: "none",
  },
  cartEmptyMessage: {
    fontSize: "18px",
    fontFamily: "Poppins",
    fontWeight: "500",
    color: "#757575",
    textAlign: "center",
    mt: "20px",
  },
};
const listItems = [
  { id: 1, label: "Quantity" },
  { id: 2, label: "Price" },
  { id: 3, label: "Subtotal" },
];

export default function ShoppingCart({
  cartProduct,
  deleteProduct,
  variant,
  selectedOption,
  setSelectedOption,
  count,
  setCount,
  calculateShippingAdjustment,
  calculateTotalPrice,
  subTotalPrice,
  navigateToNextTab,
  options,
}) {
  const handleIncrement = (index: number) => {
    setCount((prevCounts) => {
      const newCounts = [...prevCounts];
      newCounts[index] += 1;
      return newCounts;
    });
  };

  const handleDecrement = (index: number) => {
    setCount((prevCounts) => {
      const newCounts = [...prevCounts];
      newCounts[index] = Math.max(newCounts[index] - 1, 1);
      return newCounts;
    });
  };

  const handleOptionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedOption(event.target.value);
  };

  const handleCheckout = () => {
    const updatedProducts = cartProduct.map((product, index) => ({
      ...product,
      quantity: count[index],
    }));

    fetch("http://localhost:3000/cart/update", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedProducts),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) {
          console.log("Products updated successfully!");
        } else {
          console.log("Failed to update products: " + data.message);
        }
      })
      .catch((error) => {
        console.error("Error updating products:", error);
      });
  };

  return (
    <Box sx={styles.main}>
      <Box sx={styles.leftSideBox}>
        <Box sx={styles.leftSideHeader}>
          <Typography sx={styles.headerListItem}>Products</Typography>
          <Box sx={styles.listItemBox}>
            {listItems.map((list) => (
              <Typography key={list.id} sx={styles.headerListItem}>
                {list.label}
              </Typography>
            ))}
          </Box>
        </Box>
        <Box sx={styles.productslist}>
          {cartProduct.length > 0 ? (
            cartProduct.map((product, index) => (
              <ProductBox
                key={product.id}
                product={product}
                deleteProduct={deleteProduct}
                count={count[index]}
                setCount={setCount}
                handleIncrement={() => handleIncrement(index)}
                handleDecrement={() => handleDecrement(index)}
                subTotalPrice={subTotalPrice[index]}
                variant={ProjectDetails.ShoppingCart}
              />
            ))
          ) : (
            <Typography sx={styles.cartEmptyMessage}>
              Your cart is empty.
            </Typography>
          )}
        </Box>
      </Box>
      <Box sx={styles.rightSideBox}>
        <Box>
          <Typography sx={styles.rightSideTitle}>Cart summary</Typography>
          <RadioGroup value={selectedOption} onChange={handleOptionChange}>
            <FormGroup sx={styles.formGroup}>
              {options.map((option, index) => {
                return (
                  <FormControlLabel
                    key={index}
                    control={<Radio sx={styles.formCheckBox} />}
                    label={
                      <Box sx={styles.label}>
                        <Typography sx={styles.about}>
                          {option.choice}
                        </Typography>
                        <Typography sx={styles.about}>
                          {option.icon}
                          {option.price}
                        </Typography>
                      </Box>
                    }
                    value={String(option.id)}
                    sx={[
                      styles.formControlLabel,
                      selectedOption === String(option.id) &&
                        styles.selectedLabel,
                    ]}
                  />
                );
              })}
            </FormGroup>
          </RadioGroup>
          <Box sx={{ ...styles.pricesBoxes, py: "14px" }}>
            <Typography sx={styles.subtotal}>Subtotal</Typography>
            <Typography sx={styles.subtotal}>
              ${calculateTotalPrice().toFixed(2)}
            </Typography>
          </Box>
          <Box sx={{ ...styles.pricesBoxes, marginBottom: "40px" }}>
            <Typography sx={styles.total}>Total</Typography>
            <Typography sx={styles.total}>
              ${calculateShippingAdjustment().toFixed(2)}
            </Typography>
          </Box>
        </Box>
        <Button variant="contained" sx={styles.button} onClick={handleCheckout}>
          Checkout
        </Button>
      </Box>
    </Box>
  );
}
