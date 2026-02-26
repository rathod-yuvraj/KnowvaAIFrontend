import api from "./api";

export const improveContent = async (title, content) => {
  const res = await api.post("/ai/improve", { title, content });
  return res.data.data || res.data;
};