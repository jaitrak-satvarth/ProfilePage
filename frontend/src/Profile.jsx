import React, { useEffect, useState } from "react";
import API, {
  initAuthTokenFromStorage,
  setAuthToken,
  updateProfile,
} from "./api";
import { useNavigate } from "react-router-dom";
import "./Profile.css"
export default function Profile() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [err, setErr] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    initAuthTokenFromStorage();
    API.get("profile/")
      .then((res) => setUser(res.data))
      .catch((error) => {
        console.error(error);
        setErr("Failed to fetch profile. Please login again.");
        setAuthToken(null);
        navigate("/login");
      });

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    setAuthToken(token);
    API.get("profile/")
      .then((res) => setUser(res.data))
      .catch((err) => {
        console.error(err);
        navigate("/login");
      });
  }, []);

  const submitUpdate = async (e) => {
    e.preventDefault();
    setMessage("Updating...");

    try {
      const updated = await updateProfile(username);
      setUser(updated);
      setMessage("Profile Updated.");
    } catch (err) {
      console.error(err);
      const detail = err.response?.data || err.message;
      setMessage(typeof detail === "string" ? detail : JSON.stringify(detail));
    }
  };
function logout() {
  setAuthToken(null);
    localStorage.removeItem("refresh");
    navigate("/login");
  }

  if (!user) return <div>Loading...</div>;
  return (
    <div className="container">
      <h2>Welcome, {user.username}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <br />
      <br />
      <form onSubmit={submitUpdate} style={{ marginTop: "20px" }}>
        <label htmlFor="username">Edit Username:</label>
        <input
          type="text"
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <br />
        <button type="submit">Update Username</button>
        <div className="message" style={{ marginTop: "10px" }}>{message}</div>
      </form>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
