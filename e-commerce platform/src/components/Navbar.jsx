import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/femmora-logo.png";

function CustomNavbar() {
  const navigate = useNavigate();

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("cart");

    alert("Logged Out Successfully");
    navigate("/");
  };

  return (
    <Navbar
      expand="lg"
      className="py-3 shadow-sm"
      style={{
        background: "linear-gradient(90deg, #0f0f0f, #1a1a1a, #0f0f0f)",
        borderBottom: "1px solid rgba(212, 175, 55, 0.25)",
      }}
    >
      <Container>
        {/* BRAND LOGO + NAME */}
        <Navbar.Brand
          as={Link}
          to="/home"
          className="d-flex align-items-center gap-3"
          style={{ textDecoration: "none" }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "2px solid #d4af37",
              boxShadow: "0 0 12px rgba(212, 175, 55, 0.35)",
              backgroundColor: "#f8f3eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={logo}
              alt="Femmora Logo"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          <div className="d-flex flex-column">
            <span
              style={{
                color: "#d4af37",
                fontSize: "30px",
                fontWeight: "700",
                letterSpacing: "5px",
                lineHeight: "1",
                fontFamily: "Georgia, serif",
              }}
            >
              FEMMORA
            </span>
            <small
              style={{
                color: "#f5e7b2",
                letterSpacing: "2px",
                fontSize: "11px",
                marginTop: "4px",
              }}
            >
              BEAUTY • ELEGANCE • YOU
            </small>
          </div>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          style={{
            borderColor: "#d4af37",
            backgroundColor: "rgba(212, 175, 55, 0.08)",
          }}
        />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center gap-lg-2">
            <Nav.Link
              as={Link}
              to="/home"
              style={navLinkStyle}
            >
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/products"
              style={navLinkStyle}
            >
              Products
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/profile"
              style={navLinkStyle}
            >
              Profile
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/users"
              style={navLinkStyle}
            >
              Users
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/cart"
              style={navLinkStyle}
            >
              Cart ({cartCount})
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/addproduct"
              style={navLinkStyle}
            >
              Add Product
            </Nav.Link>
            <Nav.Link as={Link} to="/admin">
  Dashboard
</Nav.Link>

            <Button
              onClick={logout}
              className="ms-lg-3 mt-3 mt-lg-0 px-4"
              style={{
                background: "linear-gradient(135deg, #d4af37, #b8860b)",
                border: "none",
                color: "#111",
                fontWeight: "600",
                borderRadius: "30px",
                boxShadow: "0 4px 12px rgba(212, 175, 55, 0.35)",
              }}
            >
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

const navLinkStyle = {
  color: "#f4e9cfe7",
  fontWeight: "500",
  fontSize: "15px",
  letterSpacing: "0.5px",
  padding: "8px 14px",
  borderRadius: "20px",
  transition: "all 0.3s ease",
};

export default CustomNavbar;