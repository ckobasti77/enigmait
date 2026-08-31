import { OG_IMAGE } from "@/constants/site";
import type { Metadata } from "next";
import PrivacyPolicy from "./_components/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Politika privatnosti — Enigma Digital",
  description:
    "Kako Enigma Digital prikuplja, koristi i štiti vaše lične podatke u skladu sa važećim propisima.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Politika privatnosti — Enigma Digital",
    description:
      "Kako Enigma Digital prikuplja, koristi i štiti vaše lične podatke u skladu sa važećim propisima.",
    type: "website",
    locale: "sr_RS",
    url: "/privacy",
    // Next metadata ne spaja duboko: bez ovoga stranica ostaje bez og:image.
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return <PrivacyPolicy />;
}

