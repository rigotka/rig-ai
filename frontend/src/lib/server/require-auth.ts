import "server-only";

import { redirect } from "next/navigation";
import { getAuthToken } from "./auth";

const API_URL = process.env.API_URL;

export async function requireAuth() {
  const token = await getAuthToken();

  if (!token || !API_URL) {
    redirect("/admin/login");
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch {
    throw new Error("Authentication service unavailable");
  }

  if (response.status === 401 || response.status === 403) {
    redirect("/admin/login");
  }

  if (!response.ok) {
    throw new Error("Failed to verify authentication");
  }

  return token;
}
