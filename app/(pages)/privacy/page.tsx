import { OG_IMAGE, SITE_NAME, withSiteName } from "@/constants/site";
import type { Metadata } from "next";
import PrivacyPolicy from "./_components/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Politika privatnosti",
  description:
    "Kako Enigma IT prikuplja, koristi i štiti vaše lične podatke u skladu sa važećim propisima.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: withSiteName("Politika privatnosti"),
    description:
      "Kako Enigma IT prikuplja, koristi i štiti vaše lične podatke u skladu sa važećim propisima.",
    type: "website",
    siteName: SITE_NAME,
    locale: "sr_RS",
    url: "/privacy",
    // Next metadata ne spaja duboko: bez ovoga stranica ostaje bez og:image.
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return <PrivacyPolicy />;
}

