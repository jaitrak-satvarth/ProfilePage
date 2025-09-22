// import React, { useState } from "react";
// import { useNavigate, useLocation } from 'react-router-dom';
// import { verifyOtp } from "./api";

// function VerifyOTP() {
//   const [otp, setOtp] = useState("");
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { username } = location.state || {};

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!username) {
//       alert("Username missing");
//       return;
//     }
//     if (!otp) {
//       alert("Enter OTP");
//       return;
//     }
//     const result = await verifyOtp({ username, otp });
//     if (result.token) {
//       // save token and user info
//       localStorage.setItem("token", result.token);
//       localStorage.setItem("username", username);
//       navigate("/profile");
//     } else {
//       alert("OTP verification failed: " + (result.error || "Unknown error"));
//     }
//   };

//   return (
//     <div>
//       <h2>Verify OTP</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           placeholder="Enter OTP"
//           value={otp}
//           onChange={(e) => setOtp(e.target.value)}
//           required
//         />
//         <button type="submit">Verify</button>
//       </form>
//     </div>
//   );
// }

// export default VerifyOTP;

// frontend/src/pages/Verify.jsx
import React, { useState } from "react";
import API, { setAuthToken } from "./api";
import { useNavigate } from "react-router-dom";

export default function Verify() {
  const [username, setUsername] = useState("");
  // setUsername(localStorage.getItem("username"));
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
      const resp = await API.post("verify-otp/", { username, otp });
      const token = resp.data.token;
      setAuthToken(token);
      setMsg("Logged in!");
      navigate("/profile");
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.detail || "OTP verification failed");
    }
  };

  return (
    <div>
      <h2>Enter Username & OTP</h2>
      <form onSubmit={submit}>
        <input
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          placeholder="otp"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />
        <button type="submit">Verify & Login</button>
      </form>
      <div>{msg}</div>
    </div>
  );
}
