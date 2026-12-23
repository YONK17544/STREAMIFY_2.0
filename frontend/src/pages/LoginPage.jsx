import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { axiosInstance } from "../lib/axios.js";
import { useNavigate } from "react-router";

function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const { setAuthUser } = useContext(AuthContext);

   const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
        const response = await axiosInstance.post("/auth/login", {
            email,
            password
        });

        setAuthUser(response.data.user);
        if (response.data.user.isOnboarded) {
            navigate("/home");
        } else {
            navigate("/onboarding");
        }// Redirect to home page after successful login

        console.log(response.data);

    } catch (error) {
        setError(error.response?.data?.message || "Something went wrong.");
    }
};

    return (
    <div>
        <h1>Login to Streamify</h1>

        <form onSubmit={handleLogin}>
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p>{error}</p>}

            <button type="submit">Login</button>
        </form>
    </div>
);
}

export default LoginPage;