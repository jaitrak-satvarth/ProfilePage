// import React, { useState, useEffect } from "react";
// import { getProfile, updateProfile } from "./api";

// function Profile() {
//   const [user, setUser] = useState(null);
//   const [editing, setEditing] = useState(false);
//   const [newUsername, setNewUsername] = useState("");

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       // redirect to login
//       window.location.href = "/login";
//       return;
//     }
//     getProfile(token).then(data => {
//       if (data.username) {
//         setUser(data);
//       } else {
//         alert("Could not fetch profile");
//       }
//     });
//   }, []);

//   const handleEdit = async () => {
//     const token = localStorage.getItem("token");
//     const result = await updateProfile(token, newUsername);
//     if (result.username) {
//       setUser(prev => ({ ...prev, username: result.username }));
//       setEditing(false);
//     } else {
//       alert("Update failed: " + (result.error || "Unknown error"));
//     }
//   };

//   if (!user) return <div>Loading...</div>;

//   return (
//     <div>
//       <h2>Welcome, {user.username}</h2>
//       <p>Email: {user.email}</p>
//       {editing ? (
//         <div>
//           <input
//             value={newUsername}
//             onChange={(e) => setNewUsername(e.target.value)}
//             placeholder="New Username"
//           />
//           <button onClick={handleEdit}>Save</button>
//         </div>
//       ) : (
//         <button onClick={() => setEditing(true)}>Edit Username</button>
//       )}
//     </div>
//   );
// }

// export default Profile;


// frontend/src/pages/Profile.jsx
import React, { useEffect, useState } from "react";
import API, { initAuthTokenFromStorage, setAuthToken, updateProfile } from "./api";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [err, setErr] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    initAuthTokenFromStorage();
    API.get("profile/")
      .then(res => setUser(res.data))
      .catch(error => {
        console.error(error);
        setErr("Failed to fetch profile. Please login again.");
        setAuthToken(null);
        navigate("/verify");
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

  if (err) return <div>{err}</div>;
  if (!user) return <div>Loading profile...</div>;

  return (
    <div className="container">
      <h2>Welcome, {user.username}</h2>
      <p>Email: {user.email}</p>
      <p>Joined: {user.created_at || "N/A"}</p>
      <form onSubmit={submitUpdate} style={{ marginTop: "20px" }}>
        <label htmlFor="username">Edit Username:</label><br />
        <input
          type="text"
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Update Username</button>
      </form>

      <div style={{ marginTop: "10px" }}>{message}</div>
    </div>
  );
}
