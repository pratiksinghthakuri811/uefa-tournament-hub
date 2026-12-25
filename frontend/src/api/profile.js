import { api } from "./client";

export function updateProfile(details) {
  return api("/profile", { method: "PUT", body: details });
}

export function uploadAvatar(formData) {
  return api("/profile/avatar", { method: "PUT", body: formData });
}

export function removeAvatar() {
  return api("/profile/avatar", { method: "DELETE" });
}
