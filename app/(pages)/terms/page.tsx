import { OG_IMAGE } from "@/constants/site";
import type { Metadata } from "next";
import TermsOfService from "./_components/TermsOfService";

export const metadata: Metadata = {
  title: "Uslovi korišćenja — Enigma Digital",
  description:
    "Pravila i uslovi pod kojima koristite sajt i digitalne usluge Enigma Digital.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Uslovi korišćenja — Enigma Digital",
    description:
      "Pravila i uslovi pod kojima koristite sajt i digitalne usluge Enigma Digital.",
    type: "website",
    locale: "sr_RS",
    url: "/terms",
    // Next metadata ne spaja duboko: bez ovoga stranica ostaje bez og:image.
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return <TermsOfService />;
}

