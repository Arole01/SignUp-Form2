import React, { useContext, useState } from "react";
import { AppContext } from "./AppContext";

const LoginForm = () => {
    const { login, err } = useContext(AppContext);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email, password);
    if (success) {
        alert("Login successful ✅");
    }
    };

    return (
    <div className="login-container" style={{ marginBottom: "20px" }}>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
        <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
        /><br />
        <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        /><br />
        <button className="btnn" type="submit">Login</button>
        </form>
        {err && <p style={{ color: "red" }}>{err}</p>}
    </div>
    );
};

export default LoginForm;
