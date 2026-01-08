import api from "./api";
import { saveToken } from "../utils/storage";

export const login = async (username, password) => {
  const res = await api.post("/auth/login", { username, password });
  await saveToken(res.data.token);
  return res.data.user;
};

export const register = async (username, password) => {
  await api.post("/auth/register", { username, password });
};
