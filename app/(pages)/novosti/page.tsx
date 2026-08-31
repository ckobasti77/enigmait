import { Suspense } from "react";
import type { Metadata } from "next";
import AutoTypingConsole from "@/components/ui/auto-typing-console";
import CtaButton from "@/components/ui/cta-button";
import {
  api,
  fetchQueryWithRevalidate,
  type PublicPostSummary,
} from "@/lib/convex";
import { SITE_NAME, SITE_URL, OG_IMAGE } from "@/constants/site";
import NovostiFeed from "./_components/NovostiFeed";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Novosti i uvidi — Enigma Digital",
  description:
    "Tehnički uvidi, arhitektonske odluke, analize kvarova i iskustva iz razvoja digitalnih proizvoda i AI sistema.",
  alternates: {
    canonical: "/novosti",
  },
  openGraph: {
    title: "Novosti i uvidi — Enigma Digital",
    description:
      "Tehnički uvidi, arhitektonske odluke, analize kvarova i iskustva iz razvoja digitalnih proizvoda i AI sistema.",
    type: "website",
    locale: "sr_RS",
    siteName: SITE_NAME,
    url: `${SITE_URL}/novosti`,
    // Next metadata ne spaja duboko: bez ovoga stranica ostaje bez og:image.
    images: [OG_IMAGE],
  },
};

export default async function NovostiPage() {
  let posts: PublicPostSummary[] = [];

  try {
    const data = await fetchQueryWithRevalidate(
      api.postsPublic.listPublished,
      {
        workspaceSlug: "enigma",
        limit: 50,
      },
      3600
    );
    posts = (data as { posts?: PublicPostSummary[] })?.posts ?? [];
  } catch {
    // Ako Convex nije dostupan u trenutku builda, generiše se statična osnova,
    // a ISR (revalidate = 3600) osvežava listu na produkciji.
    posts = [];
  }

  return (
    <>
      {/* 01 - Hero sekcija novosti */}
      <section className="site-gutter theme-section relative overflow-hidden pb-12 pt-24 transition-theme md:pb-16 md:pt-28">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-10 z-0 h-[460px] w-[460px] -translate-x-1/2 rounded-full glow-accent blur-[150px]"
        />

        <div className="site-container relative z-10 flex flex-col gap-10">
          <div className="flex max-w-3xl flex-col gap-5">
            <span className="text-xs uppercase tracking-[0.6em] text-cyan-400">
              Uvidi iz prakse
            </span>
            <AutoTypingConsole
              text="Iskustva, odluke i tehnologije"
              className="text-left text-3xl md:text-4xl"
            />
            <p className="text-base leading-relaxed text-theme-muted md:text-lg">
              Prakse sa produkcije, analiza softverskih odluka, arhitektura modernih
              veb aplikacija i realna iskustva u primeni AI rešenja.
            </p>
          </div>
        </div>
      </section>

      {/* 02 - Filter i mreža objavljenih postova (Klijentski filter bez obaranja ISR-a) */}
      <section className="site-gutter theme-section border-t border-theme/60 py-12 transition-theme sm:py-16">
        <div className="site-container">
          <Suspense
            fallback={
              <div className="py-12 text-center text-sm text-theme-muted">
                Učitavanje novosti...
              </div>
            }
          >
            <NovostiFeed initialPosts={posts} />
          </Suspense>
        </div>
      </section>

      {/* 03 - Završni CTA */}
      <section className="site-gutter theme-section border-t border-theme py-16 transition-theme sm:py-20">
        <div className="site-container flex flex-col items-center gap-5 text-center">
          <h2 className="max-w-2xl text-2xl leading-snug text-theme-primary md:text-3xl">
            Želite da sarađujemo na vašem sledećem projektu?
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-theme-muted">
            Razgovarajmo o vašim ciljevima, arhitekturi i izradi modernog
            softverskog rešenja skrojenog za rast.
          </p>
          <div className="pt-2">
            <CtaButton href="/contact">Zakažite razgovor</CtaButton>
          </div>
        </div>
      </section>
    </>
  );
}
