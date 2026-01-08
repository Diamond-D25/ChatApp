import axios from "axios";
import { getToken } from "../utils/storage";

const api = axios.create({
  baseURL: "http://192.168.1.70:3000/api",
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
