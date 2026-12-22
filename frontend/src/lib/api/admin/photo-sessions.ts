import { PhotoSession } from "../../types";
import { adminApiRequest } from "../admin-client";

export function getAll() {
  return adminApiRequest<PhotoSession[]>("/photo-sessions", {
    method: "GET",
  });
}
