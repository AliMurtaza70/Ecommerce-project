import {
  Box,
  Button,
  FormControlLabel,
  FormGroup,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import ProductBox from "../shoppingcart/ProductBox.tsx";
import { ProjectDetails } from "../../Cart.tsx";

const styles = {
  main: {
    // width: "100%",
    display: "flex",
    gap: "64px",
    justifyContent: "space-between",
    mt: "40px",
  },
  leftSide: {
    width: "57.42%",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  rightSide: {
    height: "max-content",
    width: "37.42%",
    outline: "1px solid #6C7275",
    boxSizing: "border-box",
    borderRadius: "6px",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
  },
  formBox: {
    width: "100%",
    padding: "40px 24px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    outline: "1px solid #6C7275",
    borderRadius: "4px",
  },
  formBoxHeading: {
    fontSize: "20px",
    fontFamily: "Poppins",
    fontWeight: "600",
    lineHeight: "28px",
  },
  rowTextFieldBox: {
    display: "flex",
    gap: "24px",
  },
  TextFieldBox: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  label: {
    color: "#6C7275",
    fontSize: "12px",
    fontWeight: "700",
    textTransform: "uppercase",
    fontFamily: "Poppins",
    lineHeight: "12px",
  },
  textField: {
    "& .MuiInputBase-input": {
      p: "8.5px 16px",
    },
  },
  formGroup: {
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
  about: {
    fontSize: "16px",
    fontFamily: "Poppins",
    lineHeight: "26px",
    color: "#141718",
  },
  selectedLabel: {
    backgroundColor: "#F3F5F7",
  },
  button: {
    backgroundColor: "black",
    color: "white",
    py: "14px",
    borderRadius: "8px",
    textTransform: "none",
  },
  rightSideTitle: {
    fontSize: "20px",
    fontFamily: "Poppins",
    fontWeight: "600",
    lineHeight: "28px",
  },
  productslist: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
  },
  cartEmptyMessage: {
    fontSize: "18px",
    fontFamily: "Poppins",
    fontWeight: "500",
    color: "#757575",
    textAlign: "center",
    mt: "20px",
  },
  inputBox: {
    mt: "12px",
    display: "flex",
    gap: "12px",
  },
  priceBox: {
    py: "13px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  shipping: {
    fontSize: "16px",
    fontWeight: "400",
    fontFamily: "Poppins",
    lineHeight: "26px",
  },
};

const TextFieldsBox = ({ data }) => {
  return (
    <Box key={data.id} sx={styles.TextFieldBox}>
      <Typography sx={styles.label}>{data.label}</Typography>
      <TextField
        required
        placeholder={data.label}
        sx={{ ...styles.textField, width: data.width }}
      />
    </Box>
  );
};

const contactBoxRowTextField = [
  { id: 1, label: "First name", width: "285.5px" },
  { id: 2, label: "Last name", width: "285.5px" },
];
const contactBoxColumnTextField = [
  { id: 1, label: "Phone Number", width: "100%" },
  { id: 2, label: "Email address", width: "100%" },
];
const shippingBoxColumn = [
  { id: 1, label: "Stress Address", width: "100%" },
  { id: 2, label: "Country", width: "100%" },
  { id: 3, label: "Town / City", width: "100%" },
];
const shippingBoxRow = [
  { id: 1, label: "State", width: "285.5px" },
  { id: 2, label: "Zip Code", width: "285.5px" },
];
const paymentMethodColumn = [{ id: 1, label: "Card Number", width: "100%" }];
const paymentMethodRow = [
  { id: 1, label: "Expiration date", width: "285.5px" },
  { id: 2, label: "CVC", width: "285.5px" },
];
const options = [
  { id: 1, choice: "Pay by Card Credit" },
  { id: 2, choice: "Paypal" },
];
export default function CheckOut({
  cartProduct,
  subTotalPrice,
  variant,
  navigateToNextTab,
  calculateShippingAdjustment,
}) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleOptionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedOption(event.target.value);
  };

  return (
    <Box sx={styles.main}>
      <Box sx={styles.leftSide}>
        <Box sx={styles.formBox}>
          <Typography sx={styles.formBoxHeading}>
            Contact Information
          </Typography>
          <Box sx={styles.rowTextFieldBox}>
            {contactBoxRowTextField.map((field) => (
              <TextFieldsBox data={field} />
            ))}
          </Box>
          <Box sx={{ ...styles.rowTextFieldBox, flexDirection: "column" }}>
            {contactBoxColumnTextField.map((field) => (
              <TextFieldsBox data={field} />
            ))}
          </Box>
        </Box>
        <Box sx={styles.formBox}>
          <Typography sx={styles.formBoxHeading}>Shipping Address</Typography>
          <Box sx={{ ...styles.rowTextFieldBox, flexDirection: "column" }}>
            {shippingBoxColumn.map((field) => (
              <TextFieldsBox data={field} />
            ))}
          </Box>
          <Box sx={styles.rowTextFieldBox}>
            {shippingBoxRow.map((field) => (
              <TextFieldsBox data={field} />
            ))}
          </Box>
        </Box>
        <Box sx={styles.formBox}>
          <Typography sx={styles.formBoxHeading}>Payment method</Typography>
          <RadioGroup value={selectedOption} onChange={handleOptionChange}>
            <FormGroup sx={styles.formGroup}>
              {options.map((option, index) => {
                return (
                  <FormControlLabel
                    key={index}
                    control={<Radio sx={styles.formCheckBox} />}
                    label={
                      <Typography sx={styles.about}>{option.choice}</Typography>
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
          <Box sx={{ ...styles.rowTextFieldBox, flexDirection: "column" }}>
            {paymentMethodColumn.map((field) => (
              <TextFieldsBox data={field} />
            ))}
          </Box>
          <Box sx={styles.rowTextFieldBox}>
            {paymentMethodRow.map((field) => (
              <TextFieldsBox data={field} />
            ))}
          </Box>
        </Box>
        <Button
          variant="contained"
          sx={styles.button}
          onClick={navigateToNextTab}
        >
          Place Order
        </Button>
      </Box>
      <Box sx={styles.rightSide}>
        <Typography sx={styles.rightSideTitle}>Order summary</Typography>
        <Box sx={styles.productslist}>
          {cartProduct.length > 0 ? (
            cartProduct.map((product, index) => (
              <ProductBox
                key={product.id}
                product={product}
                subTotalPrice={subTotalPrice[index]}
                variant={variant.CheckoutDetails}
              />
            ))
          ) : (
            <Typography sx={styles.cartEmptyMessage}>
              Your cart is empty.
            </Typography>
          )}
        </Box>
        <Box sx={styles.inputBox}>
          <TextField
            placeholder="input"
            sx={{
              "& .MuiInputBase-input": {
                p: "14px 16px",
              },
              width: "258px",
            }}
          />
          <Button sx={{ ...styles.button, width: "96px" }}>Apply</Button>
        </Box>
        <Box sx={styles.priceBox}>
          <Typography sx={styles.shipping}>Shipping</Typography>
          <Typography sx={{ ...styles.shipping, fontWeight: "600" }}>
            Free
          </Typography>
        </Box>
        <Box sx={styles.priceBox}>
          <Typography
            sx={{ ...styles.shipping, fontSize: "20px", fontWeight: "600" }}
          >
            Total
          </Typography>
          <Typography sx={{ ...styles.shipping, fontWeight: "600" }}>
            ${calculateShippingAdjustment().toFixed(2)}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
