import { Box } from "@mui/material";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Page from "./app/dashboard/page.tsx";
import DetailPage from "./app/dashboard/productDetails/DetailPage.tsx";
import ProductPage from "./app/productPage/Page.tsx";
import CartPage from "./app/dashboard/cart/Cart.tsx";
import CartDrawer from "./components/cart/CartDrawer.tsx";
import { CartProvider } from "../src/context/CartContext.tsx";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Box>
          <Routes>
            <Route path="/" element={<Page />} />
            <Route path="products" element={<ProductPage />} />
            <Route path="/products/:id" element={<DetailPage />} />
            <Route path="/cart" element={<CartPage />}></Route>
          </Routes>
        </Box>
        <CartDrawer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
