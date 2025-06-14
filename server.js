const express = require("express");
const cors = require("cors");
const fs = require("fs"); // File system module
const path = require("path"); // To handle file paths

const app = express();
const PORT = 3000;

// Enable CORS for all origins
app.use(cors());

// Middleware to parse JSON requests
app.use(express.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, "public")));

// Define the path to the cart.json file
const cartFilePath = path.join(__dirname, "public", "data", "cart.json");

// Route to handle adding a product to the cart
app.post("/cart", (req, res) => {
  const product = req.body;

  // Validate the product data
  if (!product || !product.id || !product.title || !product.price) {
    return res.status(400).send("Invalid product data.");
  }

  // Read the existing cart data
  fs.readFile(cartFilePath, "utf-8", (err, data) => {
    if (err) {
      console.error("Error reading cart file:", err);
      return res.status(500).send("Error reading cart file.");
    }

    const cart = data ? JSON.parse(data) : []; // Parse existing cart data or initialize an empty array

    // Check if the product already exists in the cart (based on the unique `id`)
    const existingProductIndex = cart.findIndex(
      (item) => item.id === product.id
    );

    if (existingProductIndex !== -1) {
      // If the product already exists in the cart, respond with a message
      return res.status(400).send("Product already in the cart.");
    }

    // Add the new product to the cart
    cart.push(product);

    // Write the updated cart back to the file
    fs.writeFile(cartFilePath, JSON.stringify(cart, null, 2), (err) => {
      if (err) {
        console.error("Error writing to cart file:", err);
        return res.status(500).send("Error saving to cart.");
      }

      // Respond with success
      res.send("Product added to cart successfully!");
    });
  });
});

// Route to fetch cart data (GET request)
app.get("/cart", (req, res) => {
  fs.readFile(cartFilePath, "utf-8", (err, data) => {
    if (err) {
      console.error("Error reading cart file:", err);
      return res.status(500).send("Error reading cart file.");
    }
    res.json(JSON.parse(data)); // Return cart data as JSON
  });
});

// Route to handle deleting a product from the cart
app.delete("/cart", (req, res) => {
  const { id } = req.body; // Assuming you send the product ID in the request body

  // Validate that an id is provided
  if (!id) {
    return res.status(400).send("Product ID is required.");
  }

  // Read the existing cart data
  fs.readFile(cartFilePath, "utf-8", (err, data) => {
    if (err) {
      console.error("Error reading cart file:", err);
      return res.status(500).send("Error reading cart file.");
    }

    let cart = data ? JSON.parse(data) : []; // Parse existing cart data or initialize an empty array

    // Filter out the product with the provided ID
    const updatedCart = cart.filter((product) => product.id !== id);

    // Check if a product with the given ID exists in the cart
    if (cart.length === updatedCart.length) {
      return res.status(404).send("Product not found in the cart.");
    }

    // Write the updated cart back to the file
    fs.writeFile(cartFilePath, JSON.stringify(updatedCart, null, 2), (err) => {
      if (err) {
        console.error("Error writing to cart file:", err);
        return res.status(500).send("Error saving cart after deletion.");
      }

      // Respond with success
      res.send("Product removed from cart successfully.");
    });
  });
});

// Route to handle updating product quantities in the cart
app.post("/cart/update", (req, res) => {
  const updatedProducts = req.body;

  if (!Array.isArray(updatedProducts) || updatedProducts.length === 0) {
    return res.status(400).json({ message: "Invalid product data." });
  }

  // Log the incoming data
  console.log("Received updated products:", updatedProducts);

  fs.readFile(cartFilePath, "utf-8", (err, data) => {
    if (err) {
      console.error("Error reading cart file:", err);
      return res.status(500).json({ message: "Error reading cart file." });
    }

    let cart = data ? JSON.parse(data) : []; // Parse existing cart data or initialize an empty array

    updatedProducts.forEach((updatedProduct) => {
      const existingProductIndex = cart.findIndex(
        (product) => product.id === updatedProduct.id
      );

      if (existingProductIndex !== -1) {
        // Update the quantity of the existing product in the cart
        console.log(`Updating product: ${updatedProduct.id}`);
        cart[existingProductIndex].quantity = updatedProduct.quantity;
      } else {
        // If product does not exist in the cart, add it
        console.log(`Adding new product: ${updatedProduct.id}`);
        cart.push(updatedProduct);
      }
    });

    // Write the updated cart back to the file
    fs.writeFile(cartFilePath, JSON.stringify(cart, null, 2), (err) => {
      if (err) {
        console.error("Error writing to cart file:", err);
        return res.status(500).json({ message: "Error saving cart." });
      }

      // Respond with success
      console.log("Cart updated successfully.");
      res.json({ message: "Cart updated successfully." });
    });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
