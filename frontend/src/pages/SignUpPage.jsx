import { useState} from "react";
import { axiosInstance } from "../lib/axios";
import { useNavigate } from "react-router";

function SignupPage() {

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();
   

    const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    try {
        await axiosInstance.post("/auth/signup", {
                fullName,
                email,
                password
            });

        navigate("/login");

    } catch (error) {
        setError(error.response?.data?.message || "Something went wrong.");
    }
};

    return (
        <div>
    <h1>Create your Streamify account</h1>

    <form onSubmit={handleSignup}>
        <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
        />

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

        <button type="submit">Create Account</button>
    </form>
</div>
    );
}

export default SignupPage;