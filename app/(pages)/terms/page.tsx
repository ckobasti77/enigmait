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
  },
};

export default function Page() {
  return <TermsOfService />;
}

