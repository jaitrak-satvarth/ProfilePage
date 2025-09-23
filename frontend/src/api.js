import axios from "axios";
export const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/";

const API = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});
export function setAuthToken(token) {
  if (token) {
    API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    localStorage.setItem("token", token);
  } else {
    delete API.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
  }
}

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
export function setRefreshToken(refresh) {
  if (refresh) localStorage.setItem("refresh", refresh);
  else localStorage.removeItem("refresh");
}

export function initAuthTokenFromStorage() {
  const token = localStorage.getItem("token");
  if (token) {
    API.defaults.headers.common["Authorization"] = `Token ${token}`;
  }
}

export async function loginUser(credentials) {
  try {
    const response = await API.post("token/", {
      username: credentials.username,
      password: credentials.password,
    });
    const { access, refresh } = response.data;
    setAuthToken(access);
    setRefreshToken(refresh);
    const userResponse = await API.get("/profile/");
    const user = userResponse.data;
    return { token: access, user };
  } catch (error) {
    console.error("Login failed:", error);
    return {
      error: error.response?.data?.detail || "Something went wrong during login",
    };
  }
}

// from chatgpt
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refresh = localStorage.getItem("refresh");
      if (!refresh) {
        // No refresh token -> force login
        setAuthToken(null);
        setRefreshToken(null);
        window.location.href = "/verify";
        return Promise.reject(error);
      }
      try {
        const res = await axios.post(`${API_URL}token/refresh/`, { refresh });
        const newAccess = res.data.access;
        setAuthToken(newAccess);
        originalRequest.headers["Authorization"] = `Bearer ${newAccess}`;
        return API(originalRequest);
      } catch (err) {
        setAuthToken(null);
        setRefreshToken(null);
        window.location.href = "/verify";
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  }
);

export default API;
