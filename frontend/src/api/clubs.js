import { api } from "./client";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export function getClubs({ search = "", status = "" } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set("search", search.trim());
  if (status && status !== "All") params.set("status", status);
  const query = params.toString();
  return api(query ? `/clubs?${query}` : "/clubs");
}

export function getClubById(id) {
  return api(`/clubs/${id}`);
}

export function createClub(club) {
  return api("/clubs", { method: "POST", body: club });
}

export function updateClub(id, club) {
  return api(`/clubs/${id}`, { method: "PUT", body: club });
}

export function deleteClub(id) {
  return api(`/clubs/${id}`, { method: "DELETE" });
}

export function followClub(id) {
  return api(`/clubs/${id}/follow`, { method: "POST" });
}

export function unfollowClub(id) {
  return api(`/clubs/${id}/follow`, { method: "DELETE" });
}

export function getClubFollowers(id) {
  return api(`/clubs/${id}/followers`);
}

export function uploadClubDossier(id, formData) {
  return api(`/clubs/${id}/dossier`, { method: "PUT", body: formData });
}

export function removeClubDossier(id) {
  return api(`/clubs/${id}/dossier`, { method: "DELETE" });
}

export function clubDossierUrl(id) {
  return `${API_URL}/clubs/${id}/dossier`;
}
