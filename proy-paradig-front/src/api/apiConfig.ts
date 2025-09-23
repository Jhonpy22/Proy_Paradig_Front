import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5069",
  timeout: 5000,
});

// Interceptores para manejo de errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Solo log errores críticos, no debugging
    if (error.response?.status >= 500) {
      console.error("Error del servidor:", error.response?.data?.message || error.message);
    }
    return Promise.reject(error);
  }
);

export default api;
