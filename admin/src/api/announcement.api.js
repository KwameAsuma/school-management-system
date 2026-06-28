import api from "./axios";

export const announcementApi = {
  getAnnouncements: async () => {
    const { data } = await api.get("/api/announcements");
    return data;
  },

  createAnnouncement: async (announcementData) => {
    const { data } = await api.post("/api/announcements", announcementData);
    return data;
  },

  updateAnnouncement: async (id, announcementData) => {
    const { data } = await api.put(
      `/api/announcements/${id}`,
      announcementData,
    );
    return data;
  },

  toggleAnnouncement: async (id) => {
    const { data } = await api.patch(`/api/announcements/${id}/toggle`);
    return data;
  },
};
