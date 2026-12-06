import { OG_IMAGE, SITE_NAME, withSiteName } from "@/constants/site";
import type { Metadata } from "next";
import TermsOfService from "./_components/TermsOfService";

export const metadata: Metadata = {
  title: "Uslovi korišćenja",
  description:
    "Pravila i uslovi pod kojima koristite sajt i digitalne usluge Enigma IT.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: withSiteName("Uslovi korišćenja"),
    description:
      "Pravila i uslovi pod kojima koristite sajt i digitalne usluge Enigma IT.",
    type: "website",
    siteName: SITE_NAME,
    locale: "sr_RS",
    url: "/terms",
    // Next metadata ne spaja duboko: bez ovoga stranica ostaje bez og:image.
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return <TermsOfService />;
}

