type RequestOptions = {
  method?: "POST" | "PATCH";
  body?: unknown;
};

export async function requestJson<T>(url: string, options: RequestOptions = {}) {
  const response = await fetch(url, {
    method: options.method ?? "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error ?? "Something went wrong.");
  }

  return data as T;
}
