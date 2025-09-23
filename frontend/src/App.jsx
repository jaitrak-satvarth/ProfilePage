import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Register from "./Register";
import Verify from "./VerifyOTP";
import Login from "./Login";
import Profile from "./Profile";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="nav">
        <Link className="navLink" to="/">Register</Link> <span>  </span>
        <Link className="navLink" to="/login">Login</Link> <span>  </span>
        <Link className="navLink" to="/verify">VerofyOTP</Link> <span>  </span>
        <Link className="navLink" to="/profile">Profile</Link> <span>  </span>
      </nav>
      <Routes className="box">
        <Route path="/" element={<Register />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}
