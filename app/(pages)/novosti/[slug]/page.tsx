import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { fetchQuery } from "convex/nextjs";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import CtaButton from "@/components/ui/cta-button";
import {
  api,
  coverUrlOrNull,
  formatPostDate,
  POST_CATEGORIES,
  type PublicPostDetail,
  type PublicPostSummary,
} from "@/lib/convex";
import { SITE_NAME, SITE_URL } from "@/constants/site";
import ArticleBody from "../_components/ArticleBody";

export const revalidate = 3600;
export const dynamicParams = true;

type PostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  try {
    // Isti razlog kao u app/sitemap.ts: jedan poziv sa limit 50 znači da se
    // 51. post i dalje nikad ne prerenderuje. `dynamicParams = true` bi ga
    // spasao, ali tek na prvi zahtev — a to je sporija prva poseta bez razloga.
    const slugs: { slug: string }[] = [];
    let cursor: string | undefined = undefined;
    for (let stranica = 0; stranica < 40; stranica++) {
      const result: {
        posts?: PublicPostSummary[];
        nextCursor?: string | null;
        hasMore?: boolean;
      } = await fetchQuery(api.postsPublic.listPublished, {
        workspaceSlug: "enigma",
        limit: 50,
        ...(cursor ? { cursor } : {}),
      });
      for (const post of result?.posts ?? []) slugs.push({ slug: post.slug });
      if (!result?.hasMore || !result?.nextCursor) break;
      cursor = result.nextCursor;
    }
    return slugs;
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  let post: PublicPostDetail | null;

  try {
    post = await fetchQuery(api.postsPublic.getPublishedBySlug, {
      workspaceSlug: "enigma",
      slug,
    });
  } catch (error) {
    // KRITIČNO (§10, plan 332–353): Propusti grešku dalje
    throw error;
  }

  if (!post) {
    return {
      title: "Članak nije pronađen",
    };
  }

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.dek;
  const canonical =
    post.canonicalUrl || `${SITE_URL}/novosti/${post.slug}`;
  const customOgUrl = coverUrlOrNull(post.ogImageUrl);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      type: "article",
      siteName: SITE_NAME,
      locale: "sr_RS",
      url: canonical,
      publishedTime: new Date(post.publishedAt).toISOString(),
      modifiedTime: new Date(post.updatedAt).toISOString(),
      authors: [post.authorName],
      ...(customOgUrl
        ? {
            images: [
              {
                url: customOgUrl,
                alt: post.coverAlt || post.title,
                width: 1200,
                height: 630,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(customOgUrl ? { images: [customOgUrl] } : {}),
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;

  let post: PublicPostDetail | null;

  try {
    post = await fetchQuery(api.postsPublic.getPublishedBySlug, {
      workspaceSlug: "enigma",
      slug,
    });
  } catch (error) {
    // ========================================================================
    // KRITIČNO (§10, plan 332–353) — 404 NIJE ISTO ŠTO I KVAR
    // ========================================================================
    // Kada Convex baci izuzetak (mrežni pad, nedostupan backend, greška servisa),
    // greška se re-throw-uje. Next.js vraća HTTP status 500.
    // Time se sprečava da Googlebot i drugi crawler-i izbace validnu stranicu
    // iz indeksa, jer će se crawler vratiti kasnije kada kvar prođe.
    // ========================================================================
    throw error;
  }

  if (!post) {
    // Samo stvarni null (post ne postoji u bazi ili nije u statusu 'published')
    // aktivira 404 Not Found.
    notFound();
  }

  const categoryInfo = POST_CATEGORIES[post.category] ?? {
    label: post.category,
    shortLabel: post.category,
  };
  const coverUrl = coverUrlOrNull(post.coverUrl);
  const customOgUrl = coverUrlOrNull(post.ogImageUrl);

  // Strukturirani podaci (JSON-LD) na srpskom jeziku (§8, §20.2)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.dek,
        datePublished: new Date(post.publishedAt).toISOString(),
        dateModified: new Date(post.updatedAt).toISOString(),
        inLanguage: "sr-Latn-RS",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${SITE_URL}/novosti/${post.slug}`,
        },
        author: {
          "@type": "Person",
          name: post.authorName,
          ...(post.authorRole ? { jobTitle: post.authorRole } : {}),
        },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/icon.png`,
          },
        },
        image:
          customOgUrl ||
          coverUrl ||
          `${SITE_URL}/novosti/${post.slug}/opengraph-image`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Početna",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Novosti",
            item: `${SITE_URL}/novosti`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `${SITE_URL}/novosti/${post.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <article className="site-gutter theme-section relative overflow-hidden pb-16 pt-24 transition-theme md:pb-24 md:pt-28">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-10 z-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full glow-accent blur-[160px]"
        />

        <div className="site-container relative z-10 max-w-4xl">
          {/* Nazad na novosti */}
          <Link
            href="/novosti"
            className="group mb-8 inline-flex items-center gap-2 text-sm text-theme-muted transition-colors hover:text-cyan-300"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Sve novosti</span>
          </Link>

          {/* Zaglavlje članka */}
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs text-theme-muted">
              <Link
                href={`/novosti?category=${post.category}`}
                className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 font-accent text-xs uppercase tracking-wider text-cyan-300 transition-colors hover:bg-cyan-400/20"
              >
                {categoryInfo.label}
              </Link>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-cyan-400/70" aria-hidden />
                <time dateTime={new Date(post.publishedAt).toISOString()}>
                  {formatPostDate(post.publishedAt)}
                </time>
              </span>
              {post.readingMinutes ? (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-cyan-400/70" aria-hidden />
                  <span>{post.readingMinutes} min čitanja</span>
                </span>
              ) : null}
            </div>

            <h1 className="text-3xl font-bold leading-tight text-theme-primary md:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            <p className="text-lg leading-relaxed text-theme-muted md:text-xl">
              {post.dek}
            </p>

            {/* Autor */}
            <div className="flex items-center gap-3 border-y border-theme/60 py-4 text-sm text-theme-muted">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-theme bg-cyan-400/10 text-cyan-300">
                <User className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <span className="font-semibold text-theme-primary">
                  {post.authorName}
                </span>
                {post.authorRole ? (
                  <span className="block text-xs text-theme-muted">
                    {post.authorRole}
                  </span>
                ) : null}
              </div>
            </div>
          </header>

          {/* Cover slika */}
          {coverUrl ? (
            <div className="relative my-10 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-theme bg-black/20">
              <Image
                src={coverUrl}
                alt={post.coverAlt || post.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 896px"
              />
            </div>
          ) : null}

          {/* ========================================================================
              KRITIČNO (§20.4, plan 860–869) — IZUZEĆE OD LANGUAGEPROVIDER PREVOĐENJA
              ========================================================================
              `data-no-translate="true"` i `translate="no"` obezbeđuju da
              LanguageProvider u potpunosti preskoči manipulaciju DOM tekstualnim
              čvorovima unutar tela ovog posta.
              ======================================================================== */}
          <div
            data-no-translate="true"
            translate="no"
            className="mt-8 border-t border-transparent pt-4"
          >
            <ArticleBody content={post.body} />
          </div>

          {/* Tagovi */}
          {post.tags && post.tags.length > 0 ? (
            <footer className="mt-12 border-t border-theme/60 pt-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-theme-muted">
                <span className="font-accent uppercase tracking-wider text-cyan-400">
                  Tagovi:
                </span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-theme theme-card-muted px-2.5 py-1 text-theme-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </footer>
          ) : null}
        </div>
      </article>

      {/* Završni CTA */}
      <section className="site-gutter theme-section border-t border-theme py-16 transition-theme sm:py-20">
        <div className="site-container flex flex-col items-center gap-5 text-center">
          <h2 className="max-w-2xl text-2xl leading-snug text-theme-primary md:text-3xl">
            Imate projekat o kome želite da razgovaramo?
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-theme-muted">
            Naš tim vam stoji na raspolaganju za analizu zahteva, tehničku
            arhitekturu i izradu kompletnog digitalnog rešenja.
          </p>
          <div className="pt-2">
            <CtaButton href="/contact">Kontaktirajte nas</CtaButton>
          </div>
        </div>
      </section>

      {/* Srpski JSON-LD u serviranom HTML-u */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
