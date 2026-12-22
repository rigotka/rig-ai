export async function adminApiRequest<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`/api/admin${endpoint}`, {
    ...options,
    cache: "no-store",
    headers: {
      ...(!(options?.body instanceof FormData) && {
        "Content-Type": "application/json",
      }),
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const text = await response.text();

  if (!text) {
    return undefined as T;
  }

  return JSON.parse(text) as T;
}
