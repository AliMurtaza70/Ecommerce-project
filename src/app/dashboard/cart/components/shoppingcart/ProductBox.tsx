import { Box, Button, IconButton, InputBase, Typography } from "@mui/material";
import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { ProjectDetails } from "../../Cart.tsx";

const styles = {
  main: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    py: "24px",
    borderBottom: "1px solid #E8ECEF",
  },
  leftSide: {
    display: "flex",
    gap: "16px",
  },
  productDetails: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    my: "7px",
  },
  productName: {
    fontSize: "14px",
    fontWeight: "600",
    lineHeight: "22px",
    fontFamily: "Poppins",
    whiteSpace: "wrap",
    overflow: "hidden",
    maxWidth: "130px",
    textOverflow: "ellipsis",
    maxHeight: "70px",
  },
  button: {
    textTransform: "none",
    fontSize: "14px",
    fontWeight: "600",
    lineHeight: "22px",
    fontFamily: "Poppins",
    color: "#6C7275",
    width: "83px",
    px: "5px",
  },
  rightSide: {
    display: "flex",
    justifyContent: "space-between",
    width: "350px",
  },
  counterBox: {
    display: "flex",
    gap: "24px",
    alignItems: "center",
  },
  counter: {
    display: "flex",
    alignItems: "center",
    borderRadius: "8px",
    height: "32px",
  },
  iconButton: {
    width: "25px",
    height: "20px",
    padding: "5px",
  },
  price: {
    fontSize: "18px",
    fontWeight: "500",
    lineHeight: "30px",
    fontFamily: "Poppins",
  },
  subtotal: {
    fontFamily: "Poppins",
    fontSize: "18px",
    fontWeight: "700",
    lineHeight: "30px",
    whiteSpace: "wrap",
    overflow: "hidden",
    maxWidth: "80px",
    textOverflow: "ellipsis",
  },
  quantity: {
    fontSize: "14px",
    fontWeight: "600",
    lineHeight: "20px",
    fontFamily: "Poppins",
  },
};

interface ProductBoxProps {
  product: any;
  deleteProduct?: (id: number) => void;
  count?: number;
  setCount?: (newCount: number[]) => void;
  handleIncrement?: () => void;
  handleDecrement?: () => void;
  subTotalPrice?: number;
  variant: any;
}

export default function ProductBox({
  product,
  deleteProduct,
  count,
  setCount,
  handleIncrement,
  handleDecrement,
  subTotalPrice,
  variant,
}: ProductBoxProps) {
  return (
    <Box
      sx={{
        ...styles.main,
        alignItems:
          variant === ProjectDetails.CheckoutDetails ? "flex-start" : "center",
      }}
    >
      <Box
        sx={{
          ...styles.leftSide,
          width:
            variant === ProjectDetails.CheckoutDetails
              ? "100%"
              : "180px",
        }}
      >
        <img src={product.img} alt={product.title} width="80px" height="96px" />
        <Box sx={styles.productDetails}>
          <Typography sx={styles.productName}>{product.title}</Typography>
          {variant === ProjectDetails.ShoppingCart ? (
            <Button
              onClick={() => deleteProduct?.(product.id)}
              variant="text"
              sx={styles.button}
              startIcon={<CloseIcon />}
            >
              Remove
            </Button>
          ) : (
            <Box>
              <Typography sx={styles.quantity}>
                Quantity: {product.quantity}
              </Typography>
            </Box>
          )}
        </Box>
      </Box>

      <Box
        sx={{
          ...styles.rightSide,
          justifyContent:
            variant === ProjectDetails.CheckoutDetails
              ? "flex-end"
              : "space-between",
        }}
      >
        {variant === ProjectDetails.ShoppingCart && (
          <Box sx={styles.counterBox}>
            <Box sx={styles.counter}>
              <IconButton
                sx={styles.iconButton}
                onClick={handleDecrement}
                disabled={(count ?? 0) <= 1}
              >
                <RemoveIcon />
              </IconButton>
              <InputBase
                value={count}
                inputProps={{
                  min: 1,
                  style: { textAlign: "center", width: 30 },
                }}
                onChange={(e) => setCount?.([Number(e.target.value)])}
              />
              <IconButton sx={styles.iconButton} onClick={handleIncrement}>
                <AddIcon />
              </IconButton>
            </Box>
          </Box>
        )}
        {variant === ProjectDetails.ShoppingCart && (
          <Typography sx={styles.price}>${product.price}</Typography>
        )}
        <Typography sx={styles.subtotal}>${subTotalPrice}</Typography>
      </Box>
    </Box>
  );
}
