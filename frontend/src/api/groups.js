import { api } from "./client";

export const getGroups = () => api("/groups");
export const getAdminGroups = () => api("/groups/admin/all");
export const createGroup = (body) => api("/groups", { method: "POST", body });
export const joinGroup = (code) => api("/groups/join", { method: "POST", body: { code } });
export const getGroupInvite = (code) => api(`/groups/invite/${encodeURIComponent(code)}`);
export const getGroup = async (code) => {
  const data = await api(`/groups/${encodeURIComponent(code)}`);
  return data;
};
