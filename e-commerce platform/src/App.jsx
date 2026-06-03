import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Products from "./pages/Products";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AddProduct from "./pages/AddProduct";
import ProductDetails from "./pages/ProductDetails";
function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/addproduct" element={<AddProduct />} />
          <Route path="/product/:slug" element={<ProductDetails />} />

        </Routes>
      </Router>
    </div>
  )
}

export default App
