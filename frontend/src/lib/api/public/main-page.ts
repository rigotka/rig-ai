import { Subject } from "@/lib/types";
import { apiRequest } from "../client";

export function getAll(): Promise<Subject[]> {
  return apiRequest<Subject[]>("/subjects", {
    method: "GET",
  });
}
