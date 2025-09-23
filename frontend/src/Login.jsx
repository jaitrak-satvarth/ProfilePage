import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { loginUser } from "./api";
import "./Login.css";

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await loginUser({ username: form.username, password: form.password });
    if (result.token) {
      localStorage.setItem("token", result.token);
      localStorage.setItem("username", result.user.username);
      navigate("/profile");
    } else {
      alert("Login failed: " + (result.error || result.message || "Unknown error"));
    }
  };
  useEffect(() => {
  const token = localStorage.getItem("token");
  if (token) {
    navigate("/profile");
  }
}, []);

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form className="login-form" onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
        <input name="password" placeholder="Password" type="password" value={form.password} onChange={handleChange} required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
