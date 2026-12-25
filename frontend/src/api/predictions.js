import { api } from "./client";

export function getPredictions() {
  return api("/predictions");
}

export function createPrediction(prediction) {
  return api("/predictions", { method: "POST", body: prediction });
}

export function updatePrediction(id, prediction) {
  return api(`/predictions/${id}`, { method: "PUT", body: prediction });
}

export function deletePrediction(id) {
  return api(`/predictions/${id}`, { method: "DELETE" });
}
