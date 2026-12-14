import { DATA_MODE, LOCAL_SITES_URL, API_SITES_URL } from "../config.js";

let cache = null;

export async function getSites() {
  if (cache) return cache;

  const url = DATA_MODE === "api" ? API_SITES_URL : LOCAL_SITES_URL;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to load sites data");

  cache = await response.json();
  return cache;
}