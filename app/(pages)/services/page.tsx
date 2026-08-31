import { OG_IMAGE } from "@/constants/site";
import type { Metadata } from "next";
import ServicesView from "./_components/ServicesView";

export const metadata: Metadata = {
  title: "Usluge — Enigma Digital",
  description:
    "Modularni skup usluga za digitalne proizvode: izrada web sajtova, mobilnih aplikacija, UI/UX dizajn, SEO i brending.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Usluge — Enigma Digital",
    description:
      "Modularni skup usluga za digitalne proizvode: izrada web sajtova, mobilnih aplikacija, UI/UX dizajn, SEO i brending.",
    type: "website",
    locale: "sr_RS",
    url: "/services",
    // Next metadata ne spaja duboko: bez ovoga stranica ostaje bez og:image.
    images: [OG_IMAGE],
  },
};

export default function ServicesPage() {
  return <ServicesView />;
}
