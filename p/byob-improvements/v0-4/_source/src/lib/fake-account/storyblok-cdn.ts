// The account pages whose content is a Storyblok story (All meals, Discover) read it here, when the prototype is built
// (on each load in dev): from the public Storyblok CDN with the read-only token, as the PDP templates read meals
// (storyblok-products). Production reads the same stories on its server with a private token.
import { getMarketShopifyPlugin, type SbProductStory } from "@/app/[locale]/(account)/account/all-meals/data";
import type { ProductDisplayDetails } from "@/lib/shopify/bundles";
import type { SbBlok, SbStory } from "@/lib/storyblok/types";
import { STORYBLOK_TOKEN } from "@/lib/storyblok-products";
import { MARKET } from "./catalogue";
import pricingSchemeTags from "./storyblok/pricing-scheme-tags.json";

/** The space's cache version: asked with it, Storyblok answers from its cache, which it lets be read far more often (production's client does the same). */
let cacheVersion: Promise<number> | null = null;
const cv = () =>
  (cacheVersion ??= fetch(`https://api.storyblok.com/v2/cdn/spaces/me?token=${STORYBLOK_TOKEN}`)
    .then((response) => response.json() as Promise<{ space: { version: number } }>)
    .then(({ space }) => space.version));

/** One read of the CDN. It limits how fast it is asked (every language is built at once), so a "too many" waits and asks again. */
async function cdn(path: string, params: Record<string, string>, locale: string): Promise<unknown> {
  const query = new URLSearchParams({ ...params, version: "published", token: STORYBLOK_TOKEN, cv: String(await cv()) });
  if (locale !== "en") query.set("language", locale);
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(`https://api.storyblok.com/v2/cdn/${path}?${query}`);
    if (response.ok) return response.json();
    if (response.status !== 429 || attempt === 5) throw new Error(`Storyblok answered ${response.status} for ${path}`);
    await new Promise((done) => setTimeout(done, 500 * 2 ** attempt));
  }
}

/** Stories named by their uuids, a page at a time. */
async function storiesByUuid(uuids: string[], locale: string): Promise<SbStory<SbBlok>[]> {
  const stories: SbStory<SbBlok>[] = [];
  for (let start = 0; start < uuids.length; start += 100) {
    const page = (await cdn("stories", { by_uuids: uuids.slice(start, start + 100).join(","), per_page: "100" }, locale)) as { stories: SbStory<SbBlok>[] };
    stories.push(...page.stories);
  }
  return stories;
}

/**
 * A story and the stories it links, as production's fetchStory gives them (`slug` a full slug, or a uuid with `byUuid`).
 * When it links more than Storyblok sends inline (50), it names them instead, and they are read by uuid.
 */
export async function storyWithRels<T extends SbBlok>(
  slug: string,
  locale: string,
  options: { resolveRelations?: string; byUuid?: boolean } = {},
): Promise<{ story: SbStory<T>; rels: SbStory<SbBlok>[] }> {
  const params: Record<string, string> = {};
  if (options.resolveRelations) params.resolve_relations = options.resolveRelations;
  if (options.byUuid) params.find_by = "uuid";
  const answer = (await cdn(`stories/${slug}`, params, locale)) as { story: SbStory<T>; rels?: SbStory<SbBlok>[]; rel_uuids?: string[] };
  const rels = answer.rels?.length ? answer.rels : await storiesByUuid(answer.rel_uuids ?? [], locale);
  if (options.resolveRelations) {
    // As production's Storyblok client does: each linked story put in the content where its uuid was, in the story and in the stories it links.
    const fields = options.resolveRelations.split(",").map((relation) => relation.split(".") as [string, string]);
    const byUuid = new Map(rels.map((rel) => [rel.uuid, rel]));
    const fill = (value: unknown, depth: number): void => {
      if (depth > 6 || !value || typeof value !== "object") return;
      if (Array.isArray(value)) return value.forEach((item) => fill(item, depth + 1));
      const blok = value as Record<string, unknown>;
      for (const [component, field] of fields) {
        if (blok.component !== component) continue;
        const linked = blok[field];
        if (typeof linked === "string") blok[field] = byUuid.get(linked) ?? linked;
        else if (Array.isArray(linked)) blok[field] = linked.map((item) => (typeof item === "string" ? (byUuid.get(item) ?? item) : item));
      }
      for (const item of Object.values(blok)) fill(item, depth + 1);
    };
    fill(answer.story.content, 0);
    for (const rel of rels) fill(rel.content, 0);
  }
  return { story: answer.story, rels };
}

/**
 * SAMPLE: what Shopify would say of each item a product links, so production's transformProduct can pick the customer's
 * one and show it. Title, handle and picture are the item's own; the price is a placeholder.
 */
export function sampleShopifyDetails(rels: SbStory<SbBlok>[]): Map<string, ProductDisplayDetails> {
  const details = new Map<string, ProductDisplayDetails>();
  for (const rel of rels as SbProductStory[]) {
    if (rel.content?.component !== "product") continue;
    for (const item of getMarketShopifyPlugin(rel.content, MARKET)?.items ?? []) {
      details.set(item.id, {
        id: item.id, title: item.name ?? rel.name, handle: item.handle ?? rel.slug, image: item.image ?? null, description: null,
        productType: "meal", tags: [pricingSchemeTags.rc, pricingSchemeTags.quantityEligible], price: "6.49", compareAtPrice: null,
        sku: null, variantTitle: null, weight: null, weightUnit: null, currencyCode: "EUR", storyblokSlug: rel.slug,
      } as ProductDisplayDetails);
    }
  }
  return details;
}
