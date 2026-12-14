import { Container, Row, Col, Card } from "react-bootstrap";
import Navbar from "../components/Navbar";
import { FaBoxOpen, FaUsers, FaShoppingCart, FaRupeeSign } from "react-icons/fa";

function AdminDashboard() {

  const dashboard = {
    products: 120,
    users: 48,
    orders: 86,
    revenue: 156750,
  };

  return (
    <>
      <Navbar />

      <Container className="mt-5">

        <h2
          className="mb-4"
          style={{
            fontWeight: "bold",
            color: "#b8860b",
          }}
        >
          Admin Dashboard
        </h2>

        <Row>

          <Col md={3}>
            <Card
              className="shadow border-0"
              style={{ borderRadius: "15px" }}
            >
              <Card.Body className="text-center">
                <FaBoxOpen
                  size={45}
                  color="#b8860b"
                />
                <h3 className="mt-3">
                  {dashboard.products}
                </h3>
                <p>Total Products</p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card
              className="shadow border-0"
              style={{ borderRadius: "15px" }}
            >
              <Card.Body className="text-center">
                <FaUsers
                  size={45}
                  color="#b8860b"
                />
                <h3 className="mt-3">
                  {dashboard.users}
                </h3>
                <p>Total Users</p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card
              className="shadow border-0"
              style={{ borderRadius: "15px" }}
            >
              <Card.Body className="text-center">
                <FaShoppingCart
                  size={45}
                  color="#b8860b"
                />
                <h3 className="mt-3">
                  {dashboard.orders}
                </h3>
                <p>Total Orders</p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card
              className="shadow border-0"
              style={{ borderRadius: "15px" }}
            >
              <Card.Body className="text-center">
                <FaRupeeSign
                  size={45}
                  color="#b8860b"
                />
                <h3 className="mt-3">
                  ₹{dashboard.revenue}
                </h3>
                <p>Total Revenue</p>
              </Card.Body>
            </Card>
          </Col>

        </Row>

        <Row className="mt-5">

          <Col md={6}>

            <Card className="shadow">

              <Card.Header
                style={{
                  background: "#000",
                  color: "#d4af37",
                }}
              >
                Recent Orders
              </Card.Header>

              <Card.Body>

                <table className="table">

                  <thead>

                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Status</th>
                    </tr>

                  </thead>

                  <tbody>

                    <tr>
                      <td>#1001</td>
                      <td>Anagha</td>
                      <td>Delivered</td>
                    </tr>

                    <tr>
                      <td>#1002</td>
                      <td>Rahul</td>
                      <td>Pending</td>
                    </tr>

                    <tr>
                      <td>#1003</td>
                      <td>Arjun</td>
                      <td>Processing</td>
                    </tr>

                  </tbody>

                </table>

              </Card.Body>

            </Card>

          </Col>

          <Col md={6}>

            <Card className="shadow">

              <Card.Header
                style={{
                  background: "#000",
                  color: "#d4af37",
                }}
              >
                Low Stock Products
              </Card.Header>

              <Card.Body>

                <table className="table">

                  <thead>

                    <tr>
                      <th>Product</th>
                      <th>Stock</th>
                    </tr>

                  </thead>

                  <tbody>

                    <tr>
                      <td>Luxury Lipstick</td>
                      <td>5</td>
                    </tr>

                    <tr>
                      <td>Hair Serum</td>
                      <td>3</td>
                    </tr>

                    <tr>
                      <td>Body Lotion</td>
                      <td>2</td>
                    </tr>

                  </tbody>

                </table>

              </Card.Body>

            </Card>

          </Col>

        </Row>

      </Container>
    </>
  );
}

export default AdminDashboard;