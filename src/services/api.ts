import axios from "axios";

const baseURL: string = import.meta.env.VITE_API_URL ?? "/api";

const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

export const mockApi = axios.create({
  baseURL: "/mock",
  timeout: 10000,
});

export default api;
