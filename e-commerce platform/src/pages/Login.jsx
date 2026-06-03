import axios from "axios"
import { useState } from "react"

function Login() {

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    })

    const handleChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value })
    }

    const login = async () => {

        const res = await axios.post("http://localhost:3005/user/login", loginData)
        localStorage.setItem("token",
            res.data.token
        )
        alert(res.data.msg)
    }

    return (
        <div>
            <h2>Login</h2>
            <input name="email" placeholder="Email" onChange={handleChange} />
            <input name="password" placeholder="Password" onChange={handleChange} />
            <button onClick={login}>Login</button>
        </div>
    )
}

export default Login