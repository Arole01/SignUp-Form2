import React, { useContext } from "react";
import { AppContext } from "./AppContext";

const UserProfile = () => {
    const { user, logout } = useContext(AppContext);

    if (!user) {
    return <p>No user logged in</p>;
    }

    return (
    <div style={{ marginTop: "20px", padding: "10px", border: "1px solid #ccc" }}>
        <h2>Welcome, {user.names} 👋</h2>
        <p>Email: {user.email}</p>
        <p>Phone: {user.phoneNumber}</p>
    <button className="btn" onClick={logout}>Logout</button>
    </div>
);
};

export default UserProfile;
