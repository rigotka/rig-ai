import { CreatePhotoSessionRequest } from "../../types";
import { apiRequest } from "../client";

export function create(request: CreatePhotoSessionRequest) {
  return apiRequest<void>("/api/photo-sessions", {
    method: "POST",
    body: JSON.stringify(request),
  });
}
