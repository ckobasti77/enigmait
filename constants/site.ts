export const SITE_NAME = "Enigma Digital";
// Produkcija služi na www: `https://enigmait.rs` vraća 308 na
// `https://www.enigmait.rs` (provereno 29.08.2026). Kanonik, sitemap i
// metadataBase moraju da pokazuju na adresu koja STVARNO služi, ne na onu
// koja preusmerava — inače sitemap prijavljuje same redirekcije, a kanonik
// pokazuje na stranicu koja ne odgovara direktno.
// Ako se ikad pređe na apex bez www, menja se SAMO ova linija (+ Vercel).
export const SITE_URL = "https://www.enigmait.rs";
export const SITE_DEFAULT_TITLE = "Enigma Digital";
export const SITE_DEFAULT_DESCRIPTION =
  "Digitalni proizvodi koji pretvaraju radoznalost u lojalne klijente.";
