import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("shancom_admin_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getJobs = () => api.get("/jobs");
export const applyForJob = (jobId, formData) =>
  api.post(`/applicants/apply/${jobId}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
export const createContact = (payload) => api.post("/contacts", payload);
export const subscribeNewsletter = (payload) => api.post("/newsletter", payload);
export const adminLogin = (payload) => api.post("/auth/login", payload);
export const getAdminStats = () => api.get("/admin/stats");
export default api;
