import React, { useState } from "react";
import axios from "axios";

function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    discountPrice: "",
    stock: "",
    category: "",
    images: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const addProduct = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3005/product/addproduct",
        product
      );

      alert(res.data.msg || "Product added successfully!");

      setProduct({
        name: "",
        slug: "",
        description: "",
        price: "",
        discountPrice: "",
        stock: "",
        category: "",
        images: "",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to add product");
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{ width: "600px", borderRadius: "15px" }}
      >
        <h2 className="text-center mb-4">Add Product</h2>

        <form onSubmit={addProduct}>
          <input
            type="text"
            className="form-control mb-3"
            name="name"
            placeholder="Name"
            value={product.name}
            onChange={handleChange}
          />

          <input
            type="text"
            className="form-control mb-3"
            name="slug"
            placeholder="Slug"
            value={product.slug}
            onChange={handleChange}
          />

          <input
            type="text"
            className="form-control mb-3"
            name="description"
            placeholder="Description"
            value={product.description}
            onChange={handleChange}
          />

          <input
            type="number"
            className="form-control mb-3"
            name="price"
            placeholder="Price"
            value={product.price}
            onChange={handleChange}
          />

          <input
            type="number"
            className="form-control mb-3"
            name="discountPrice"
            placeholder="Discount Price"
            value={product.discountPrice}
            onChange={handleChange}
          />

          <input
            type="number"
            className="form-control mb-3"
            name="stock"
            placeholder="Stock"
            value={product.stock}
            onChange={handleChange}
          />

          <input
            type="text"
            className="form-control mb-3"
            name="category"
            placeholder="Category"
            value={product.category}
            onChange={handleChange}
          />

          <input
            type="text"
            className="form-control mb-4"
            name="images"
            placeholder="Image URL"
            value={product.images}
            onChange={handleChange}
          />

          <button type="submit" className="btn btn-success w-100">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;