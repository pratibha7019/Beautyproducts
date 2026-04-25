const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection
mongoose.connect("mongodb://localhost:27017/beauty-products")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ✅ Schema
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
});

const Product = mongoose.model("Product", productSchema);

// ✅ Routes
app.get("/products", async (req, res) => {
  const data = await Product.find();
  res.json(data);
});

app.post("/products", async (req, res) => {
  const newProduct = new Product(req.body);
  await newProduct.save();
  res.json(newProduct);
});

// ✅ Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});