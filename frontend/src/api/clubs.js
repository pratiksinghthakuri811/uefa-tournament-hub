import { api } from "./client";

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
