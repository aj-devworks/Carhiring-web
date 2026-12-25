import axios from "axios";

export const API_URL =
  import.meta.env.VITE_API_URL || "https://carhiring-web.onrender.com";

const client = axios.create({ baseURL: `${API_URL}/api` });

// Send the login token with every request.
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Photos uploaded through the backend live on the Flask server.
export const imageUrl = (path) =>
  path?.startsWith("/uploads") ? `${API_URL}${path}` : path;

// Turns an API error into a message you can show in a toast.
export const getErrorMessage = (error) =>
  error.response?.data?.error || "Something went wrong. Please try again.";

export default client;
