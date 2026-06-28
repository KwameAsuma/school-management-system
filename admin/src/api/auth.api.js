import api from "./axios";

export const authApi = {
  login: async (email, password) => {
    const { data } = await api.post("/api/auth/login", { email, password });
    return data;
  },

  logout: async () => {
    const { data } = await api.post("/api/auth/logout");
    return data;
  },

  getMe: async () => {
    const { data } = await api.get("/api/auth/me");
    return data;
  },
};
