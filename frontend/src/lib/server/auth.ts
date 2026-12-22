import "server-only";
import { cookies } from "next/headers";

const COOKIE_NAME = "rigai_token";

export async function getAuthToken() {
  const cookieStore = await cookies();

  return cookieStore.get(COOKIE_NAME)?.value ?? null;
}
