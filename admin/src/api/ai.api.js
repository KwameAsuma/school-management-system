import api from "./axios";

export const aiApi = {
  sendMessage: async (message, conversationHistory) => {
    const { data } = await api.post("/api/ai/chat", {
      message,
      conversationHistory,
    });
    return data;
  },
};
