// // helper for API calls


// const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/";

// export async function registerUser({ username, email, password }) {
//   const res = await fetch(`${API_URL}/register/`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ username, email, password }),
//   });
//   return res.json();
// }

// export async function verifyOtp({ username, otp }) {
//   const res = await fetch(`${API_URL}/verify-otp/`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ username, otp }),
//   });
//   return res.json();
// }

// export async function loginUser({ username, password }) {
//   const res = await fetch(`${API_URL}/login/`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ username, password }),
//   });
//   return res.json();
// }

// export async function getProfile(token) {
//   const res = await fetch(`${API_URL}/profile/`, {
//     method: "GET",
//     headers: {
//       "Content-Type": "application/json",
//       "Authorization": `Token ${token}`,
//     }
//   });
//   return res.json();
// }

// export async function updateProfile(token, newUsername) {
//   const res = await fetch(`${API_URL}/profile/`, {
//     method: "PUT",
//     headers: {
//       "Content-Type": "application/json",
//       "Authorization": `Token ${token}`,
//     },
//     body: JSON.stringify({ username: newUsername })
//   });
//   return res.json();
// }


// frontend/src/api.jsx
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

export async function updateProfile(newUsername) {
  try {
    const response = await API.put("/profile/", {
      username: newUsername,
    });
    return response.data;
  } catch (error) {
    console.error("Failed to update profile:", error);
    throw error;
  }
}

// set token header and localStorage
export function setAuthToken(token) {
  if (token) {
    API.defaults.headers.common["Authorization"] = `Token ${token}`;
    localStorage.setItem("token", token);
    console.log(`Hello, Your Token is ${token}.`)
  } else {
    delete API.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
  }
}

// initialize auth token on app load
export function initAuthTokenFromStorage() {
  const token = localStorage.getItem("token");
  if (token) {
    API.defaults.headers.common["Authorization"] = `Token ${token}`;
  }
}

// simple interceptor to handle 401 and errors
API.interceptors.response.use(
  (resp) => resp,
  (error) => {
    // Optionally handle global errors (e.g., token expired)
    if (error.response && error.response.status === 401) {
      // token invalid: clear it
      delete API.defaults.headers.common["Authorization"];
      localStorage.removeItem("token");
    }
    return Promise.reject(error);
  }
);

export default API;
