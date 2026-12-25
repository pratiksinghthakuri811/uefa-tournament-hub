import { api } from "./client";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export function getFixtures({ stage = "", status = "", search = "" } = {}) {
  const params = new URLSearchParams();
  if (stage && stage !== "All") params.set("stage", stage);
  if (status && status !== "All") params.set("status", status);
  if (search.trim()) params.set("search", search.trim());
  const query = params.toString();
  return api(query ? `/fixtures?${query}` : "/fixtures");
}

export function createFixture(fixture) {
  return api("/fixtures", { method: "POST", body: fixture });
}

export function updateFixture(id, fixture) {
  return api(`/fixtures/${id}`, { method: "PUT", body: fixture });
}

export function deleteFixture(id) {
  return api(`/fixtures/${id}`, { method: "DELETE" });
}

export function uploadFixtureBrief(id, formData) {
  return api(`/fixtures/${id}/brief`, { method: "PUT", body: formData });
}

export function removeFixtureBrief(id) {
  return api(`/fixtures/${id}/brief`, { method: "DELETE" });
}

export function fixtureBriefUrl(id) {
  return `${API_URL}/fixtures/${id}/brief`;
}
