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
  },
};

export default function Page() {
  return <PrivacyPolicy />;
}

