export const SITE_NAME = "Enigma IT";

/**
 * Naslov za `openGraph.title` / JSON-LD. `metadata.title` stranice nosi SAMO
 * naziv stranice: ime dodaje title template iz `app/layout.tsx`. OG naslov
 * nema template, pa ime dodaje ova funkcija - tačno jednom.
 */
export function withSiteName(title: string): string {
  return `${title} — ${SITE_NAME}`;
}
// Produkcija služi na www: `https://enigmait.rs` vraća 308 na
// `https://www.enigmait.rs` (provereno 29.08.2026). Kanonik, sitemap i
// metadataBase moraju da pokazuju na adresu koja STVARNO služi, ne na onu
// koja preusmerava — inače sitemap prijavljuje same redirekcije, a kanonik
// pokazuje na stranicu koja ne odgovara direktno.
// Ako se ikad pređe na apex bez www, menja se SAMO ova linija (+ Vercel).
export const SITE_URL = "https://www.enigmait.rs";
export const SITE_DEFAULT_TITLE = "Enigma IT";
export const SITE_DEFAULT_DESCRIPTION =
  "Digitalni proizvodi koji pretvaraju radoznalost u lojalne klijente.";

/**
 * Podrazumevana OG slika, 1200×630.
 *
 * Ranije je ovde stajao `/icon.png` — favicon od 64×64 piksela, deklarisan u
 * meta tagovima kao 1200×630. Facebook, LinkedIn i WhatsApp takvu sliku
 * odbacuju kao premalu, pa je deljeni link ostajao bez pregleda.
 */
export const OG_IMAGE = {
  url: "/og-default.png",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} — Digitalni proizvodi`,
} as const;

/**
 * Next.js metadata NE spaja duboko: kad podstranica definiše svoj `openGraph`,
 * on ZAMENJUJE roditeljski, pa `images` iz layout-a nestaje. Zbog toga je sedam
 * od osam stranica na produkciji ostalo bez `og:image`.
 *
 * Zato svaka stranica gradi svoj openGraph kroz ovu funkciju — slika se prenosi
 * po konstrukciji, a ne po nadi da će je neko zapamtiti.
 */
export function buildOpenGraph(input: {
  title: string;
  description: string;
  url: string;
  type?: "website" | "article";
  images?: { url: string; width?: number; height?: number; alt?: string }[];
}) {
  return {
    title: input.title,
    description: input.description,
    url: input.url,
    siteName: SITE_NAME,
    locale: "sr_RS",
    type: input.type ?? "website",
    images: input.images ?? [OG_IMAGE],
  };
}
