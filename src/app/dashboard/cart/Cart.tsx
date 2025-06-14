import { Box, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import Navbar from "../../../components/navbar/Navbar.tsx";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import ShoppingCart from "./components/shoppingcart/ShoppingCart.tsx";
import CheckOut from "./components/checkoutDetails/CheckOut.tsx";
import OrderComplete from "./components/OrderComplete/OrderComplete.tsx";
import Footer from "../Footer.tsx";

const styles = {
  main: {
    width: "100%",
    maxWidth: "1120px",
    margin: "80px auto",
  },
  tabBox: {
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    width: "100%",
    gap: "40px",
  },
  cartHeading: {
    fontSize: "54px",
    fontFamily: "Poppins",
    fontWeight: "500",
    letterSpacing: "-1px",
  },
  draftTab: {
    textTransform: "none",
    fontSize: "16px",
    fontWeight: "600",
    fontFamily: "Poppins",
    height: "68px",
    width: { xs: "50%", lg: "256px" },
    color: "#808080",
    "&.Mui-selected": {
      color: "black",
    },
  },
  tabs: {
    "& .MuiTabs-indicator": {
      backgroundColor: "black",
    },
  },
};
interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
export enum ProjectDetails {
  ShoppingCart,
  CheckoutDetails,
}

const TabPanel = ({ children, value, index }: TabPanelProps) => {
  if (value !== index) return null;
  return <Box sx={{ width: "100%" }}>{children}</Box>;
};

const options = [
  { id: 1, choice: "Free shipping", icon: "$", price: 0 },
  { id: 2, choice: "Express shipping", icon: "+$", price: 15 },
  { id: 3, choice: "Pick Up", icon: "%", price: 21 },
];

export default function CartPage() {
  const [value, setValue] = React.useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [cartProduct, setCartProduct] = useState<any[]>([]);
  const [count, setCount] = useState<number[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/data/cart.json");
        const data = await response.json();
        setCartProduct(data);
        setCount(data.map((product: any) => product.quantity));
      } catch (error) {
        console.log("Error fetching cart data:", error);
      }
    };
    fetchData();
  }, []);

  const deleteProduct = async (productId: string) => {
    try {
      const response = await fetch("http://localhost:3000/cart", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: productId }),
      });

      if (response.ok) {
        const updatedCartResponse = await fetch("/data/cart.json");
        const updatedCart = await updatedCartResponse.json();
        setCartProduct(updatedCart);
      } else {
        alert("Failed to delete the product.");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const subTotalPrice = cartProduct.map(
    (product, index) => product.price * count[index]
  );

  const calculateTotalPrice = () => {
    return cartProduct.reduce(
      (total, product, index) => total + product.price * count[index],
      0
    );
  };

  const calculateShippingAdjustment = () => {
    const productTotal = calculateTotalPrice();

    let shippingAdjustment = 0;
    if (selectedOption) {
      const selectedShipping = options.find(
        (option) => option.id === Number(selectedOption)
      );
      if (selectedShipping) {
        if (selectedShipping.id === 2) {
          shippingAdjustment = 15;
        } else if (selectedShipping.id === 3) {
          shippingAdjustment = productTotal * -0.21;
        }
      }
    }

    return productTotal + shippingAdjustment;
  };

  if (!cartProduct) {
    return <Box>Loading...</Box>;
  }

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  const navigateToNextTab = () => {
    setValue((prevValue) => prevValue + 1);
  };

  return (
    <>
      <Navbar />
      <Box sx={styles.main}>
        <Box sx={styles.tabBox}>
          <Typography sx={styles.cartHeading}>Cart</Typography>
          <Tabs sx={styles.tabs} value={value} onChange={handleChange}>
            <Tab sx={styles.draftTab} value={0} label="Shopping cart" />
            <Tab sx={styles.draftTab} value={1} label="Checkout details" />
            <Tab sx={styles.draftTab} value={2} label="Order complete" />
          </Tabs>
          <TabPanel value={value} index={0}>
            <ShoppingCart
              cartProduct={cartProduct}
              deleteProduct={deleteProduct}
              variant={ProjectDetails}
              selectedOption={selectedOption}
              setSelectedOption={setSelectedOption}
              count={count}
              setCount={setCount}
              calculateShippingAdjustment={calculateShippingAdjustment}
              calculateTotalPrice={calculateTotalPrice}
              subTotalPrice={subTotalPrice}
              navigateToNextTab={navigateToNextTab}
              options={options}
            />
          </TabPanel>
          <TabPanel value={value} index={1}>
            <CheckOut
              cartProduct={cartProduct}
              subTotalPrice={subTotalPrice}
              variant={ProjectDetails}
              navigateToNextTab={navigateToNextTab}
              calculateShippingAdjustment={calculateShippingAdjustment}
            />
          </TabPanel>
          <TabPanel value={value} index={2}>
            <OrderComplete
              cartProdcut={cartProduct}
              calculateShippingAdjustment={calculateShippingAdjustment}
            />
          </TabPanel>
        </Box>
      </Box>
      <Footer />
    </>
  );
}
