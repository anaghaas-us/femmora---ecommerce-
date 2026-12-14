import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState({
    _id: "",
    name: "",
    email: "",
    address: "",
    role: "",
  });

  const [edit, setEdit] = useState(false);

  // Load user from localStorage and fetch full user details if _id is missing
  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user")) || {};

        // If localStorage already has _id, use it directly
        if (storedUser._id) {
          setUser({
            _id: storedUser._id,
            name: storedUser.name || "",
            email: storedUser.email || "",
            address: storedUser.address || "",
            role: storedUser.role || "",
          });
        } else if (storedUser.email) {
          // If _id missing but email exists, fetch all users and find matching user
          const res = await axios.get("http://localhost:3005/user/users");

          const foundUser = res.data.users.find(
            (u) => u.email === storedUser.email
          );

          if (foundUser) {
            setUser(foundUser);
            localStorage.setItem("user", JSON.stringify(foundUser));
          } else {
            alert("User not found. Please login again.");
          }
        }
      } catch (error) {
        console.log("Error loading profile:", error);
      }
    };

    loadUser();
  }, []);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async () => {
    try {
      if (!user._id) {
        alert("User ID not found. Please login again.");
        return;
      }

      const res = await axios.put(
        `http://localhost:3005/user/update/${user._id}`,
        {
          name: user.name,
          email: user.email,
          address: user.address,
          role: user.role,
        }
      );

      // Save updated user in localStorage
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Profile Updated Successfully");
      setEdit(false);
    } catch (err) {
      console.log("Update error:", err);
      console.log(err.response?.data);
      alert(err.response?.data?.msg || "Update Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <h2 className="mb-4">Profile</h2>

        <input
          type="text"
          name="name"
          className="form-control mb-3"
          value={user.name}
          disabled={!edit}
          onChange={handleChange}
          placeholder="Enter name"
        />

        <input
          type="email"
          name="email"
          className="form-control mb-3"
          value={user.email}
          disabled={!edit}
          onChange={handleChange}
          placeholder="Enter email"
        />

        <input
          type="text"
          name="address"
          className="form-control mb-3"
          value={user.address}
          disabled={!edit}
          onChange={handleChange}
          placeholder="Enter address"
        />

        <input
          type="text"
          name="role"
          className="form-control mb-3"
          value={user.role}
          disabled={!edit}
          onChange={handleChange}
          placeholder="Enter role"
        />

        {!edit ? (
          <button
            className="btn btn-warning"
            onClick={() => setEdit(true)}
          >
            Edit
          </button>
        ) : (
          <button
            className="btn btn-success"
            onClick={updateProfile}
          >
            Update
          </button>
        )}
      </div>
    </>
  );
}

export default Profile;