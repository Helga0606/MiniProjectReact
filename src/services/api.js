import axios from "axios";

const api = axios.create({
  baseURL: "https://reqres.in/api",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "reqres-free-v1", 
  },
});

export const register = (payload) => api.post("/register", payload);
export const login = (payload) => api.post("/login", payload);
export const listUsers = (page = 1) => api.get("/users", { params: { page } });
export const singleUser = (id) => api.get(`/users/${id}`);

export default api;
