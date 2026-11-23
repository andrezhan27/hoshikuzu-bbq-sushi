import { restaurant } from "./content";

export type RestaurantLegalLinks = {
  terms: string | null;
  privacy: string | null;
};

const emptyLinks: RestaurantLegalLinks = { terms: null, privacy: null };

function publicUrl(value: unknown) {
  if (typeof value !== "string") return null;
  const url = URL.parse(value.trim());
  if (!url || (url.protocol !== "https:" && url.protocol !== "http:")) return null;
  if (url.username || url.password) return null;
  return url.href;
}

export async function getRestaurantLegalLinks(): Promise<RestaurantLegalLinks> {
  const projectUrl = process.env.SUPABASE_URL?.trim();
  const apiKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!projectUrl || !apiKey) return emptyLinks;

  try {
    const url = new URL("/rest/v1/restaurants", projectUrl);
    url.search = new URLSearchParams({
      select: "terms_and_conditions_url,privacy_policy_url",
      id: `eq.${restaurant.id}`,
      limit: "1",
    }).toString();

    const response = await fetch(url, {
      headers: { apikey: apiKey },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) return emptyLinks;
    const rows: { terms_and_conditions_url?: unknown; privacy_policy_url?: unknown }[] = await response.json();
    const row = rows[0];

    return {
      terms: publicUrl(row?.terms_and_conditions_url),
      privacy: publicUrl(row?.privacy_policy_url),
    };
  } catch {
    return emptyLinks;
  }
}
