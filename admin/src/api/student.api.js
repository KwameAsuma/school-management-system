import api from "./axios";

export const studentApi = {
  getStudents: async (params) => {
    const { data } = await api.get("/api/students", { params });
    return data;
  },

  getStudent: async (id) => {
    const { data } = await api.get(`/api/students/${id}`);
    return data;
  },

  createStudent: async (studentData) => {
    const { data } = await api.post("/api/students", studentData);
    return data;
  },

  updateStudent: async (id, studentData) => {
    const { data } = await api.put(`/api/students/${id}`, studentData);
    return data;
  },

  deleteStudent: async (id) => {
    const { data } = await api.delete(`/api/students/${id}`);
    return data;
  },

  exportStudents: async (params) => {
    const { data } = await api.get("/api/students/export", {
      params,
      responseType: "blob",
    });
    return data;
  },
};
