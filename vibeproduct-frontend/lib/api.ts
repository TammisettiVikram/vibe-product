import type { DashboardItem } from "./types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";

export async function fetchItems(
  query: string,
  signal?: AbortSignal
): Promise<DashboardItem[]> {
  const params = new URLSearchParams();
  if (query.trim()) {
    params.set("q", query.trim());
  }

  const url = `${API_BASE_URL}/api/items/?${params.toString()}`;
  const response = await fetch(url, { cache: "no-store", signal });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as DashboardItem[];
}
