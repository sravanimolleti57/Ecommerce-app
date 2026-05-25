const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const productRoutes =
  require("./routes/productRoutes");

const Product =
  require("./models/Product");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(
  "mongodb://127.0.0.1:27017/ecommerce"
)
.then(() => {
  console.log(
    "MongoDB Connected"
  );
})
.catch((err) => {
  console.log(err);
});

// Routes
app.use(
  "/api/products",
  productRoutes
);

// Add Products
app.get(
  "/add-products",
  async (req, res) => {

    await Product.deleteMany();

    await Product.insertMany([
      {
        name: "Laptop",
        price: 55000,
        image:
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
        category:
          "Electronics"
      },

      {
        name:
          "Smartphone",
        price: 25000,
        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
        category:
          "Mobiles"
      },

      {
        name:
          "Headphones",
        price: 3000,
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        category:
          "Accessories"
      },

      {
        name:
          "Smart Watch",
        price: 5000,
        image:
          "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500",
        category:
          "Wearables"
      },

      {
        name:
          "Gaming Mouse",
        price: 1500,
        image:
          "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
        category:
          "Accessories"
      },

      {
        name:
          "Keyboard",
        price: 2500,
        image:
          "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500",
        category:
          "Accessories"
      },

      {
        name:
          "Shoes",
        price: 3500,
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        category:
          "Fashion"
      },

      {
        name:
          "Backpack",
        price: 2000,
        image:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        category:
          "Fashion"
      },

      {
        name:
          "Bluetooth Speaker",
        price: 4000,
        image:
          "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500",
        category:
          "Electronics"
      },

      {
        name:
          "Tablet",
        price: 22000,
        image:
          "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
        category:
          "Electronics"
      },

      {
        name:
          "Camera",
        price: 45000,
        image:
          "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
        category:
          "Electronics"
      },

      {
        name:
          "Power Bank",
        price: 1800,
        image:
          "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500",
        category:
          "Accessories"
      }
    ]);

    res.send(
      "12 Products Added Successfully"
    );
  }
);

app.listen(5000, () => {
  console.log(
    "Server running on port 5000"
  );
});