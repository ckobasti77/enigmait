import { ConvexHttpClient } from "convex/browser";
import { anyApi, type FunctionReference } from "convex/server";

export const api = anyApi;

export async function fetchQueryWithRevalidate<
  Query extends FunctionReference<"query">
>(
  query: Query,
  args: Query["_args"],
  revalidate = 3600
): Promise<Query["_returnType"]> {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!url) throw new Error("NEXT_PUBLIC_CONVEX_URL is not set");
  const client = new ConvexHttpClient(url, {
    fetch: (input, init) =>
      fetch(input, {
        ...init,
        cache: "force-cache",
        next: { revalidate },
      }),
  });
  return client.query(query, args);
}



export type PostKind = "note" | "article";

export type PostCategory =
  | "novac_rokovi"
  | "odluke"
  | "kako_radi"
  | "greske"
  | "ai_razvoj"
  | "srpski_kontekst";

export const POST_CATEGORIES: Record<
  PostCategory,
  { label: string; description: string; shortLabel: string }
> = {
  novac_rokovi: {
    label: "Novac i rokovi",
    shortLabel: "Novac & rokovi",
    description: "Šta diže cenu, zašto rok proklizi i kako se piše obim posla.",
  },
  odluke: {
    label: "Odluke sa projekata",
    shortLabel: "Odluke",
    description: "Zašto smo na realnim projektima izabrali određena rešenja.",
  },
  kako_radi: {
    label: "Kako stvar radi",
    shortLabel: "Kako radi",
    description: "Tehnički mehanizmi objašnjeni jednostavno za donosioce odluka.",
  },
  greske: {
    label: "Greške i kvarovi",
    shortLabel: "Greške",
    description: "Šta je puklo u produkciji, zašto, i kako se prepoznaje i rešava.",
  },
  ai_razvoj: {
    label: "AI u razvoju",
    shortLabel: "AI razvoj",
    description: "Iskustva iz prakse kada AI piše deo koda — prednosti i zamke.",
  },
  srpski_kontekst: {
    label: "Srpski kontekst",
    shortLabel: "Domaći kontekst",
    description: "Domaći propisi, plaćanja, .rs hosting i poslovne verifikacije.",
  },
};

export const ALL_CATEGORIES = Object.keys(POST_CATEGORIES) as PostCategory[];

export function isValidCategory(category?: string | null): category is PostCategory {
  return typeof category === "string" && category in POST_CATEGORIES;
}

export type PublicPostSummary = {
  _id: string;
  _creationTime: number;
  slug: string;
  locale: string;
  kind: PostKind;
  category: PostCategory;
  title: string;
  dek: string;
  coverUrl: string | null;
  coverAlt?: string;
  authorName: string;
  authorRole?: string;
  tags: string[];
  publishedAt: number;
  updatedAt: number;
  readingMinutes?: number;
};

export type PublicPostDetail = {
  _id: string;
  _creationTime: number;
  slug: string;
  locale: string;
  kind: PostKind;
  category: PostCategory;
  title: string;
  dek: string;
  body: string;
  coverUrl: string | null;
  coverAlt?: string;
  authorName: string;
  authorRole?: string;
  tags: string[];
  publishedAt: number;
  updatedAt: number;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  ogImageUrl: string | null;
  readingMinutes?: number;
  relatedSlugs?: string[];
};

export type ListPublishedResult = {
  posts: PublicPostSummary[];
  nextCursor: string | null;
  hasMore: boolean;
};

/**
 * UKLONJENO — URL slike se NE sklapa sa strane klijenta.
 *
 * Ranije je ovde stajalo `${NEXT_PUBLIC_CONVEX_URL}/api/storage/${storageId}`.
 * Convex nema javnu `/api/storage/<id>` rutu, a `NEXT_PUBLIC_CONVEX_URL` je
 * `.convex.cloud` adresa klijentske biblioteke, ne HTTP host. Svaka takva
 * adresa vraća 404 — što bi tiho polomilo i naslovne slike i `og:image`.
 *
 * URL isporučuje backend: `ctx.storage.getUrl()` unutar javnog upita, a
 * `postsPublic` ga vraća kao `coverUrl` i `ogImageUrl`. Ovde ostaje samo
 * provera da je ono što je stiglo zaista upotrebljivo.
 */
export function coverUrlOrNull(url?: string | null): string | null {
  return url && url.length > 0 ? url : null;
}

export function formatPostDate(timestamp: number): string {
  const date = new Date(timestamp);
  return new Intl.DateTimeFormat("sr-Latn-RS", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
