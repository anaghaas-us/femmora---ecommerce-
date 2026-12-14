import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

import {
  Container,
  Row,
  Col,
  Card,
  Button,
} from "react-bootstrap";

function Products() {
  const [products, setProducts] = useState([]);

  const location = useLocation();

  const queryParams = new URLSearchParams(
    location.search
  );

  const selectedCategory =
    queryParams.get("category");

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3005/product/products"
      );

      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(
        `http://localhost:3005/product/delete/${id}`
      );

      setProducts(
        products.filter(
          (item) => item._id !== id
        )
      );

      alert("Product Deleted Successfully");
    } catch (err) {
      console.log(err);
    }
  };
  const addToCart = (product) => {
  let cart =
    JSON.parse(
      localStorage.getItem("cart")
    ) || [];

  const existingProduct = cart.find(
    (item) => item._id === product._id
  );

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  alert("Product Added To Cart");
};

  // CATEGORY FILTER
  const filteredProducts = selectedCategory
    ? products.filter(
        (item) =>
          item.category &&
          item.category.toLowerCase() ===
            selectedCategory.toLowerCase()
      )
    : products;

  return (
    <>
      <Navbar />

      <Container className="mt-4">

        <h1 className="text-center mb-4">
          {selectedCategory
            ? `${selectedCategory} Products`
            : "All Products"}
        </h1>

        <Row>
          {filteredProducts.map((item) => (
            <Col
              md={4}
              key={item._id}
              className="mb-4"
            >
              <Card
                className="shadow"
                style={{
                  height: "100%",
                }}
              >
                <Card.Img
                  variant="top"
                  src={item.images}
                  style={{
                    height: "250px",
                    objectFit: "contain",
                  }}
                />

                <Card.Body>

                  <Card.Title>
                    {item.name}
                  </Card.Title>

                  <Card.Text>
                    <strong>Price:</strong> ₹
                    {item.price}
                  </Card.Text>

                  <Card.Text>
                    {item.description}
                  </Card.Text>

                  <Card.Text>
                    <strong>Category:</strong>{" "}
                    {item.category}
                  </Card.Text>

                  <Card.Text>
                    <strong>Stock:</strong>{" "}
                    {item.stock}
                  </Card.Text>

                  <Link
  to={`/product/${item.slug}`}
>
  <Button variant="primary">
    View
  </Button>
</Link>

<Button
  variant="success"
  className="ms-2"
  onClick={() =>
    addToCart(item)
  }
>
  Add To Cart
</Button>

<Link
  to={`/updateproduct/${item._id}`}
>
  <Button
    variant="warning"
    className="ms-2"
  >
    Update
  </Button>
</Link>


                  <Button
                    variant="danger"
                    className="ms-2"
                    onClick={() =>
                      deleteProduct(item._id)
                    }
                  >
                    Delete
                  </Button>

                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

      </Container>
    </>
  );
}


export default Products;