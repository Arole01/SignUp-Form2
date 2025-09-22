import React from "react";
import { AppProvider } from "./AppContext"; // adjust path
import Signup from "./Signup"
import Login from "./Login";
import User from "./User";
import './App.css'

function App() {
  return (
    <AppProvider>
      <div style={{ fontFamily: "Poppins, sans-serif", padding: "20px" }}>
        <h1>My E-Commerce Site</h1>
        <Signup />
        <Login />
        <User/>
      </div>
    </AppProvider>
  );
}

export default App;
