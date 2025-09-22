import React, { useContext, useState } from "react";
import { AppContext } from "./AppContext";

const SignupForm = () => {
    const { signup, err } = useContext(AppContext);

    const [names, setNames] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    const handleSubmit = (e) => {
    e.preventDefault();
    const success = signup(names, email, password, phoneNumber);
    if (success) {
        alert("Signup successful 🎉");
    }
    };

    return (
    <div style={{ marginBottom: "20px" }}>
        <h2>Signup</h2>
        <form onSubmit={handleSubmit}>
        <input
            type="text"
            placeholder="Full Name"
            value={names}
            onChange={(e) => setNames(e.target.value)}
        /><br />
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
        <input
            type="text"
            placeholder="Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
        /><br />
        <button className="btnn" type="submit">Signup</button>
        </form>
        {err && <p style={{ color: "red" }}>{err}</p>}
    </div>
    );
};

export default SignupForm;
