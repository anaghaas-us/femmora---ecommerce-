import axios from "axios"
import { useState } from "react"

function Register() {
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        role: "",
        address: ""
    })

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value })
    };

    const register = async () => {
        try {
            const res = await axios.post("http://localhost:3005/user/register", user);
            alert(res.data.msg)
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <div>
            <h2>Register</h2>

            <input name="name" placeholder="Name" onChange={handleChange} />
            <input name="email" placeholder="Email" onChange={handleChange} />
            <input name="password" placeholder="Password" onChange={handleChange} />
            <input name="role" placeholder="Role" onChange={handleChange} />
            <input name="address" placeholder="Address" onChange={handleChange} />
            <button onClick={register}> Register</button>
        </div>
    )
}

export default Register