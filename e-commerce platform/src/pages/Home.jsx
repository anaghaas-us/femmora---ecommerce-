import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import {useEffect} from "react";
import Navbar from "../components/Navbar";

function Home() {
  const navigate = useNavigate();
  useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/");
  }
}, []);

  const categories = [
  {
    name: "Skincare",
    description: "Sunscreens and skincare essentials",
    image:
      "https://images.unsplash.com/photo-1612817288484-6f916006741a",
  },

  {
    name: "Lipstick",
    description: "Matte, satin and glossy lipsticks",
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa",
  },

  {
    name: "Cosmetics",
    description: "Foundation and beauty products",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
  },

  {
    name: "Nail Polish",
    description: "Premium nail colors",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371",
  },

  {
    name: "Perfume",
    description: "Luxury fragrances and perfumes",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601",
  },
    {
    name: "Hair Care",
    description: "Shampoo, conditioner, hair oil and serum",
    image:
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388",
  },

  {
    name: "Bath & Body",
    description: "Body lotion, body wash and scrubs",
    image:
      "https://plus.unsplash.com/premium_photo-1678806942687-ca85bb7117ea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmF0aCUyMGFuZCUyMGJvZHklMjB3YXNofGVufDB8fDB8fHww"
  },

  {
    name: "Beauty Tools",
    description: "Brushes, blenders and beauty accessories",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348",
  },

  {
    name: "Gift Sets",
    description: "Luxury beauty combos and gifting collections",
    image:
      "https://media.istockphoto.com/id/2224075617/photo/cosmetic-products-in-gift-box-and-christmas-balls-on-beige-background-space-for-text.webp?a=1&b=1&s=612x612&w=0&k=20&c=fz4TKOhi18hGorTLIg8MIbalZdUlA8v8QSuq_h3zcdE=",
  },

  {
    name: "Lip Care",
    description: "Lip balm, lip scrub and lip masks",
    image:
      "https://images.unsplash.com/photo-1619451334792-150fd785ee74",
  },

  {
    name: "Eye Makeup",
    description: "Kajal, eyeliner, mascara and eyeshadow",
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796",
  },
];

  return (
    <>
      <Navbar />

      <Container fluid className="p-0">

        <div
  className="hero-section"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1608979048467-6194dabc6a3d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
    height: "90vh",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    borderRadius: "15px",
    overflow: "hidden",
  }}
>
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(255,255,255,0.55)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
    }}
  >
    <h1
      style={{
        fontSize: "5rem",
        fontWeight: "bold",
        color: "#222",
      }}
    >
      Where Beauty Meets Luxury
    </h1>

    <p
      style={{
        fontSize: "1.5rem",
        color: "#444",
        marginBottom: "30px",
      }}
    >
     Curated collections of premium skincare and cosmetics for a flawless, radiant lifestyle.
    </p>

    <Button
      style={{
        backgroundColor: "#e67ab1",
        border: "none",
        padding: "12px 35px",
        borderRadius: "30px",
        fontSize: "20px",
      }}
      onClick={() => navigate("/products")}
    >
      Explore Collection
    </Button>
  </div>
</div>

        <div className="container mt-5">
  <h2
    className="mb-4 fw-bold"
    style={{ fontSize: "3rem" }}
  >
    Shop By Category
  </h2>

        <Row>
  {categories.map((category, index) => (
    <Col md={4} key={index} className="mb-4">
      <Card
  className="shadow h-100 border-0"
  style={{
    borderRadius: "20px",
    overflow: "hidden",
    transition: "0.3s",
  }}
>

        <Card.Img
          variant="top"
          src={category.image}
          style={{
            height: "250px",
            objectFit: "cover",
          }}
        />

        <Card.Body>

          <Card.Title>
            {category.name}
          </Card.Title>

          <Card.Text>
            {category.description}
          </Card.Text>

          <Button
  variant="dark"
  onClick={() =>
    navigate(`/products?category=${category.name}`)
  }
>
  View Products
</Button>

        </Card.Body>

      </Card>
    </Col>
  ))}
</Row>
</div>

      </Container>
    </>
  );
}

export default Home;