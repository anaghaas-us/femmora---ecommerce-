import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3005/user/users")
      .then((res) => {
        console.log("Users API response:", res.data);

        // res.data = { users: [...] }
        setUsers(res.data.users || []);
      })
      .catch((err) => {
        console.log("Error fetching users:", err);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <h2 className="mb-4">Registered Users</h2>

        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Role</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.address}</td>
                  <td>{user.role}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Users;