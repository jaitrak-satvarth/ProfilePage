import React, { useState } from "react";
import API, { setAuthToken, setRefreshToken } from "./api";
import "./VerifyOTP.css";
import { useNavigate } from "react-router-dom";

export default function Verify() {
  const [username, setUsername] = useState("");
  const [otp, setOtp] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (!username) {
      setMsg("Username not found. Please register again.");
      return;
    }
    setMsg("Verifying...");
    try {
      const res = await API.post("verify-otp/", { username, otp });
      const { access, refresh } = res.data;
      setAuthToken(access);
      setRefreshToken(refresh);
      setMsg("Logged in!");
      navigate("/profile");
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.detail || "OTP failed");
    }
  };

  return (
    <div className="container">
      <h2>Enter Username & OTP</h2>
      <form onSubmit={submit}>
        <input
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          placeholder="OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />
        <button type="submit">Verify</button>
      </form>
      <div>{msg}</div>
    </div>
  );
}
