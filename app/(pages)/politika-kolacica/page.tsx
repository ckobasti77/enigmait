import { OG_IMAGE, SITE_NAME, withSiteName } from "@/constants/site";
import type { Metadata } from "next";
import CookiePolicy from "./_components/CookiePolicy";

export const metadata: Metadata = {
  title: "Politika kolačića",
  description:
    "Koje kolačiće i slične tehnologije koristi enigmait.rs, čemu služe i kako menjate ili povlačite svoj pristanak.",
  alternates: {
    canonical: "/politika-kolacica",
  },
  openGraph: {
    title: withSiteName("Politika kolačića"),
    description:
      "Koje kolačiće i slične tehnologije koristi enigmait.rs, čemu služe i kako menjate ili povlačite svoj pristanak.",
    type: "website",
    siteName: SITE_NAME,
    locale: "sr_RS",
    url: "/politika-kolacica",
    // Next metadata ne spaja duboko: bez ovoga stranica ostaje bez og:image.
    images: [OG_IMAGE],
  },
};


export default function Page() {
  return <CookiePolicy />;
}
