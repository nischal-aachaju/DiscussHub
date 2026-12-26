import { api } from "./client";

export function updateName(name) {
  return api("/profile", { method: "PUT", body: { name } });
}
export function uploadAvatar(formData) {
  return api("/profile/avatar", { method: "PUT", body: formData });
}
export function removeAvatar() {
  return api("/profile/avatar", { method: "DELETE" });
}
