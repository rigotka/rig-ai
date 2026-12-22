import { Subject } from "@/lib/types";

import { adminApiRequest } from "../admin-client";

export function getAll(): Promise<Subject[]> {
  return adminApiRequest<Subject[]>("/subjects", {
    method: "GET",
  });
}

export function create(formData: FormData): Promise<void> {
  return adminApiRequest<void>("/subjects", {
    method: "POST",
    body: formData,
  });
}

export function update(id: string, formData: FormData): Promise<void> {
  return adminApiRequest<void>(`/subjects/${id}`, {
    method: "PUT",
    body: formData,
  });
}

export function remove(id: string): Promise<void> {
  return adminApiRequest<void>(`/subjects/${id}`, {
    method: "DELETE",
  });
}
