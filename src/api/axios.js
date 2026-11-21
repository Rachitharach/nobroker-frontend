
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
});

// Request interceptor: automatically adds the JWT token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Response interceptor: passes errors back to the component
api.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error)
);

export default api;
