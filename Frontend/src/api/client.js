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

// Photos stored on the Flask server start with /uploads. Cloudinary links
// are already full https addresses and pass through unchanged.
export const imageUrl = (path) =>
  path?.startsWith("/uploads") ? `${API_URL}${path}` : path;

// Shown when a vehicle photo can't be loaded.
export const FALLBACK_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#e5e7eb"/><text x="50%" y="50%" fill="#9ca3af" font-family="sans-serif" font-size="28" text-anchor="middle">Photo unavailable</text></svg>',
)}`;

// Turns an API error into a message you can show in a toast.
export const getErrorMessage = (error) => {
  const data = error.response?.data;
  if (data?.errors) {
    const first = Object.values(data.errors).flat()[0];
    if (typeof first === "string") return first;
  }
  return data?.error || "Something went wrong. Please try again.";
};

export default client;
