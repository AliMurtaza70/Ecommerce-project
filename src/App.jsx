import { Box } from "@mui/material";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Page from "./app/dashboard/page.tsx";
import DetailPage from "./app/dashboard/productDetails/DetailPage.tsx";
import ProductPage from "./app/productPage/Page.tsx";
import CheckoutPage from "./app/checkout/CheckoutPage.tsx";
import OrderPlaced from "./app/checkout/OrderPlaced.tsx";
import NotFound from "./app/notFound/NotFound.tsx";
import CartDrawer from "./components/cart/CartDrawer.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";
import { CartProvider } from "../src/context/CartContext.tsx";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Box>
          <Routes>
            <Route path="/" element={<Page />} />
            <Route path="products" element={<ProductPage />} />
            <Route path="/products/:id" element={<DetailPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-placed" element={<OrderPlaced />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Box>
        <CartDrawer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
