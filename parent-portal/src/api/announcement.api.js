import api from "./axios";

export const announcementApi = {
  getAnnouncements: async () => {
    const { data } = await api.get("/api/announcements");
    return data;
  },
};
