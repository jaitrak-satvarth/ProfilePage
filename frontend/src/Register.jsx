import React, { useState } from "react";
import API from "./api";
import { useNavigate } from "react-router-dom";
import "./Register.css"

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    localStorage.setItem("username", username);
    setMessage("Registering...");
    try {
      await API.post("register/", { username, email, password });
      setMessage(
        "Registered. OTP sent to your email (check server console in dev)."
      );
      navigate("/verify");
    } catch (err) {
      console.error(err);
      const detail = err.response?.data || err.message;
      setMessage(typeof detail === "string" ? detail : JSON.stringify(detail));
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          placeholder="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          placeholder="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Register</button>
      </form>
      <div>{message}</div>
    </div>
  );
}
