import { api } from "./client";

export const getGroups = () => api("/groups");
export const getAdminGroups = () => api("/groups/admin/all");
export const createGroup = (body) => api("/groups", { method: "POST", body });
export const joinGroup = (code) => api("/groups/join", { method: "POST", body: { code } });
export const getGroupInvite = (code) => api(`/groups/invite/${encodeURIComponent(code)}`);
export const getGroupFiles = (code) => api(`/groups/${encodeURIComponent(code)}/files`);
export const uploadGroupFile = (code, file) => {
  const body = new FormData();
  body.append("file", file);
  return api(`/groups/${encodeURIComponent(code)}/files`, { method: "POST", body });
};
export const replaceGroupFile = (code, fileId, file) => {
  const body = new FormData();
  body.append("file", file);
  return api(`/groups/${encodeURIComponent(code)}/files/${fileId}`, { method: "PUT", body });
};
export const deleteGroupFile = (code, fileId) => api(`/groups/${encodeURIComponent(code)}/files/${fileId}`, { method: "DELETE" });
export const getGroup = async (code) => {
  const data = await api(`/groups/${encodeURIComponent(code)}`);
  return data;
};
