// PROTOTYPE SHIM of production's lib/storyblok/graphql.ts (same export). Production asks Storyblok's GraphQL API with a
// private token; the only query this page makes of it is for datasource entries (the filters and labels of All Meals, in
// fetchAllMealsFilters), and those the public CDN gives with the read-only token. So each `alias: DatasourceEntries(
// datasource: "…")` in the query is answered from the CDN, in the language asked for, and anything else is empty.
// TODO(lift): production's own file is used as it is.
import { ok, type Result } from "@/lib/result";
import { STORYBLOK_TOKEN } from "@/lib/storyblok-products";

type Entry = { id: number; name: string; value: string; dimension_value?: string | null };

// Of production's options only the locale matters here (caching and draft or published don't: it is the published CDN).
export async function storyblokGraphQL<T>(query: string, variables?: Record<string, unknown>, options?: { locale?: string; version?: "draft" | "published"; cache?: RequestCache; revalidate?: number }): Promise<Result<T>> {
  const asking = typeof variables?.language === "string" ? variables.language : options?.locale;
  const language = asking && asking !== "en" ? asking : null;
  const asked = [...query.matchAll(/(\w+):\s*DatasourceEntries\(datasource:\s*"([^"]+)"/g)];
  const answered = await Promise.all(
    asked.map(async ([, alias, datasource]) => {
      const params = new URLSearchParams({ token: STORYBLOK_TOKEN, datasource, per_page: "1000" });
      if (language) params.set("dimension", language);
      const response = await fetch(`https://api.storyblok.com/v2/cdn/datasource_entries?${params}`);
      const entries = response.ok ? ((await response.json()) as { datasource_entries: Entry[] }).datasource_entries : [];
      const items = entries.map((entry) => ({ id: entry.id, name: entry.name, value: entry.value, dimensionValue: entry.dimension_value ?? null }));
      return [alias, { items }] as const;
    }),
  );
  return ok(Object.fromEntries(answered) as T);
}
