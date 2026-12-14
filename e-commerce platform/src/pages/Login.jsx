import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const login = async () => {
  try {
    const res = await axios.post(
      "http://localhost:3005/user/login",
      loginData
    );

    // Login Failed
    if (
      res.data.msg === "Wrong Password" ||
      res.data.msg === "User not found"
    ) {
      alert(res.data.msg);
      return;
    }

    // Save token
    localStorage.setItem(
      "token",
      res.data.token
    );

    // Save user
    localStorage.setItem(
      "user",
      JSON.stringify(res.data.user)
    );

    alert("Login Success");

    navigate("/home");

  } catch (err) {
    console.log(err);
    alert("Login Failed");
  }
};

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          width: "450px",
          borderRadius: "15px",
        }}
      >
        <h1 className="text-center mb-4">
          Login
        </h1>

        <input
          className="form-control mb-3"
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          className="form-control mb-4"
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button
          className="btn btn-primary w-100"
          onClick={login}
        >
          Login
        </button>

        <Link
          to="/register"
          className="btn btn-success w-100 mt-2"
        >
          Register
        </Link>
      </div>
    </div>
  );
}

export default Login;