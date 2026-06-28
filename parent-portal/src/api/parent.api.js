import api from "./axios";

export const parentApi = {
  getMyChildren: async () => {
    const { data } = await api.get("/api/parents/my-children");
    return data;
  },
};
