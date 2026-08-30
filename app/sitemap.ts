import type { MetadataRoute } from "next";
import { fetchQuery } from "convex/nextjs";
import { api, type PublicPostSummary } from "@/lib/convex";
import { SITE_URL } from "@/constants/site";

// Sitemap se kešira na sat vremena. Bez ovoga je ruta dinamična, pa SVAKI
// dolazak bota pokreće kursorsku petlju ka Convexu — do 40 upita po zahtevu.
// Plafon poziva na javnim upitima ne postoji (§7), pa je keš jedina zaštita.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services/web-development`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services/ui-ux-design`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services/mobile-app-development`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services/seo-geo`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services/branding`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services/social-media`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/novosti`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/brand`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/politika-kolacica`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  let postRoutes: MetadataRoute.Sitemap = [];

  // Kursorska petlja, NE jedan poziv sa limit: 50.
  // `listPublished` tvrdo ograničava stranicu na 50, pa bi jedan poziv značio
  // da 51. i svaki naredni post NIKAD ne uđu u sitemap — tiho, bez greške.
  // MAX_STRANICA je zaštita od beskonačne petlje ako kursor ikad zapne.
  const MAX_STRANICA = 40; // 40 × 50 = 2000 postova, više nego dovoljno
  try {
    let cursor: string | undefined = undefined;
    let stranica = 0;

    while (stranica < MAX_STRANICA) {
      const result: {
        posts?: PublicPostSummary[];
        nextCursor?: string | null;
        hasMore?: boolean;
      } = await fetchQuery(api.postsPublic.listPublished, {
        workspaceSlug: "enigma",
        limit: 50,
        ...(cursor ? { cursor } : {}),
      });

      const posts = result?.posts ?? [];
      postRoutes = postRoutes.concat(
        posts.map((post) => ({
          url: `${SITE_URL}/novosti/${post.slug}`,
          lastModified: new Date(post.updatedAt || post.publishedAt),
          changeFrequency: "monthly" as const,
          priority: 0.7,
        })),
      );

      if (!result?.hasMore || !result?.nextCursor) break;
      cursor = result.nextCursor;
      stranica++;
    }
  } catch {
    // Convex pao — statične rute i dalje izlaze. Sitemap nikad nije prazan
    // samo zato što jedan izvor nije odgovorio.
    postRoutes = [];
  }

  return [...staticRoutes, ...postRoutes];
}
