import { OG_IMAGE, SITE_NAME, withSiteName } from "@/constants/site";
import type { Metadata } from "next";
import BrandGuidelines from "./_components/BrandGuidelines";

export const metadata: Metadata = {
  title: "Brend smernice",
  description: "Zvanične smernice i vizuelni identitet Enigma IT brenda.",
  alternates: {
    canonical: "/brand",
  },
  openGraph: {
    title: withSiteName("Brend smernice"),
    description: "Zvanične smernice i vizuelni identitet Enigma IT brenda.",
    type: "website",
    siteName: SITE_NAME,
    locale: "sr_RS",
    url: "/brand",
    // Next metadata ne spaja duboko: bez ovoga stranica ostaje bez og:image.
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return <BrandGuidelines />;
}

