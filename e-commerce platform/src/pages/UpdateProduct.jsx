import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function UpdateProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    images: "",
  });

  // Get product details
  useEffect(() => {
    getProduct();
  }, [id]);

  const getProduct = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3005/product/product/id/${id}`
      );

      console.log("Product:", res.data);

      setProduct({
        name: res.data.name || "",
        description: res.data.description || "",
        price: res.data.price || "",
        category: res.data.category || "",
        stock: res.data.stock || "",
        images: res.data.images || "",
      });

    } catch (err) {
      console.log("Get Product Error:", err);
      alert("Unable to load product");
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  // Update product
  const updateProduct = async () => {
    try {
      const res = await axios.put(
        `http://localhost:3005/product/update/${id}`,
        product
      );

      console.log("Update Response:", res.data);

      alert("Product Updated Successfully");

      navigate("/products");

    } catch (err) {
      console.log("Update Error:", err);

      alert(
        err.response?.data?.msg ||
        "Update Failed"
      );
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="mb-4">
        Update Product
      </h2>

      {/* Product Name */}
      <input
        type="text"
        className="form-control mb-2"
        name="name"
        placeholder="Product Name"
        value={product.name}
        onChange={handleChange}
      />

      {/* Description */}
      <input
        type="text"
        className="form-control mb-2"
        name="description"
        placeholder="Description"
        value={product.description}
        onChange={handleChange}
      />

      {/* Price */}
      <input
        type="number"
        className="form-control mb-2"
        name="price"
        placeholder="Price"
        value={product.price}
        onChange={handleChange}
      />

      {/* Category */}
      <input
        type="text"
        className="form-control mb-2"
        name="category"
        placeholder="Category"
        value={product.category}
        onChange={handleChange}
      />

      {/* Stock */}
      <input
        type="number"
        className="form-control mb-2"
        name="stock"
        placeholder="Stock"
        value={product.stock}
        onChange={handleChange}
      />

      {/* Image URL */}
      <input
        type="text"
        className="form-control mb-3"
        name="images"
        placeholder="Image URL"
        value={product.images}
        onChange={handleChange}
      />

      <button
        className="btn btn-success"
        onClick={updateProduct}
      >
        Update Product
      </button>

      <button
        className="btn btn-secondary ms-2"
        onClick={() => navigate("/products")}
      >
        Cancel
      </button>

    </div>
  );
}

export default UpdateProduct;