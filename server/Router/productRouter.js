const express = require("express");

const router = express.Router();

const product = require("../Controllers/ProductController");


// Add Product
router.post("/addproduct", product.addProduct);


// Get All Products
router.get("/products", product.getProducts);


// Get Product By Slug
router.get("/product/slug/:slug", product.getProductBySlug);


// Get Product By ID
router.get("/product/id/:id", product.getProductById);


// Update Product
router.put("/update/:id", product.updateProduct);


// Delete Product
router.delete("/delete/:id", product.deleteProduct);


module.exports = router;