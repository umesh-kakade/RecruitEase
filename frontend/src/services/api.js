
import axios from "axios";

const api = axios.create({
  baseURL: "http://10.148.200.181:8080/api"
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Remove JSON Content-Type for FormData requests.
  // The browser will automatically set multipart/form-data
  // with the correct boundary.
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  } else if (config.data && !(config.data instanceof FormData)) {
    config.headers["Content-Type"] = "application/json";
  }

  return config;
});

export default api;
