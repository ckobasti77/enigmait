import { OG_IMAGE } from "@/constants/site";
import type { Metadata } from "next";
import CookiePolicy from "./_components/CookiePolicy";

export const metadata: Metadata = {
  title: "Politika kolačića — Enigma Digital",
  description:
    "Koje kolačiće i slične tehnologije koristi enigmait.rs, čemu služe i kako menjate ili povlačite svoj pristanak.",
  alternates: {
    canonical: "/politika-kolacica",
  },
  openGraph: {
    title: "Politika kolačića — Enigma Digital",
    description:
      "Koje kolačiće i slične tehnologije koristi enigmait.rs, čemu služe i kako menjate ili povlačite svoj pristanak.",
    type: "website",
    locale: "sr_RS",
    url: "/politika-kolacica",
    // Next metadata ne spaja duboko: bez ovoga stranica ostaje bez og:image.
    images: [OG_IMAGE],
  },
};


export default function Page() {
  return <CookiePolicy />;
}
