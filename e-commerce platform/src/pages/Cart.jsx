import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart =
      JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item._id !== id);
    updateCart(updatedCart);
  };

  const increaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item._id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    updateCart(updatedCart);
  };

  const decreaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item._id === id
        ? {
            ...item,
            quantity: item.quantity > 1 ? item.quantity - 1 : 1,
          }
        : item
    );
    updateCart(updatedCart);
  };

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = cart.length > 0 ? 50 : 0;
  const totalCost = subtotal + shipping;

  return (
    <>
      <Navbar />

      <div
        className="container my-5"
        style={{
          backgroundColor: "#f8f8f8",
          minHeight: "100vh",
          padding: "40px",
          borderRadius: "10px",
        }}
      >
        <div className="row shadow-lg bg-white rounded overflow-hidden">
          {/* LEFT SIDE - SHOPPING CART */}
          <div className="col-lg-8 p-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 style={{ fontWeight: "600" }}>Shopping Cart</h2>
              <h5 style={{ color: "#555" }}>{cart.length} Items</h5>
            </div>

            <hr />

            {/* TABLE HEADINGS */}
            <div className="row fw-bold text-muted mb-3">
              <div className="col-md-5">PRODUCT DETAILS</div>
              <div className="col-md-3 text-center">QUANTITY</div>
              <div className="col-md-2 text-center">PRICE</div>
              <div className="col-md-2 text-center">TOTAL</div>
            </div>

            {cart.length > 0 ? (
              cart.map((item) => (
                <div
                  key={item._id}
                  className="row align-items-center py-3 border-bottom"
                >
                  {/* PRODUCT DETAILS */}
                  <div className="col-md-5 d-flex align-items-center gap-3">
                    <img
                      src={item.images}
                      alt={item.name}
                      style={{
                        width: "80px",
                        height: "80px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        border: "1px solid #ddd",
                      }}
                    />

                    <div>
                      <h6 className="mb-1">{item.name}</h6>
                      <small className="text-muted d-block">
                        {item.category || "Beauty Product"}
                      </small>
                      <button
                        onClick={() => removeFromCart(item._id)}
                        style={{
                          border: "none",
                          background: "none",
                          color: "#999",
                          padding: 0,
                          fontSize: "14px",
                          marginTop: "5px",
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* QUANTITY */}
                  <div className="col-md-3 text-center">
                    <div className="d-flex justify-content-center align-items-center gap-3">
                      <button
                        onClick={() => decreaseQty(item._id)}
                        style={{
                          border: "none",
                          background: "none",
                          fontSize: "22px",
                          fontWeight: "bold",
                        }}
                      >
                        -
                      </button>

                      <span
                        style={{
                          border: "1px solid #ddd",
                          padding: "6px 14px",
                          borderRadius: "4px",
                          minWidth: "40px",
                          display: "inline-block",
                          textAlign: "center",
                        }}
                      >
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQty(item._id)}
                        style={{
                          border: "none",
                          background: "none",
                          fontSize: "22px",
                          fontWeight: "bold",
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* PRICE */}
                  <div className="col-md-2 text-center">
                    ₹{item.price}
                  </div>

                  {/* TOTAL */}
                  <div className="col-md-2 text-center fw-semibold">
                    ₹{item.price * item.quantity}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-5">
                <h4>Your cart is empty</h4>
              </div>
            )}

            <div className="mt-4">
              <button
                className="btn btn-link text-decoration-none"
                style={{ color: "#6c63ff", fontWeight: "500" }}
              >
                ← Continue Shopping
              </button>
            </div>
          </div>

          {/* RIGHT SIDE - ORDER SUMMARY */}
          <div
            className="col-lg-4 p-5"
            style={{ backgroundColor: "#fafafa" }}
          >
            <h3 className="mb-4" style={{ fontWeight: "600" }}>
              Order Summary
            </h3>

            <hr />

            <div className="d-flex justify-content-between mb-3">
              <span>ITEMS {cart.length}</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">SHIPPING</label>
              <select className="form-select">
                <option>Standard Delivery - ₹50</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">PROMO CODE</label>
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Enter your code"
              />
              <button
                className="btn"
                style={{
                  backgroundColor: "#ff6b6b",
                  color: "white",
                  width: "100px",
                }}
              >
                APPLY
              </button>
            </div>

            <hr />

            <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
              <span>TOTAL COST</span>
              <span>₹{totalCost}</span>
            </div>

            <button
              className="btn w-100"
              style={{
                backgroundColor: "#6c63ff",
                color: "white",
                padding: "12px",
                fontWeight: "500",
              }}
            >
              CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;