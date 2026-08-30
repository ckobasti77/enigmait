import type { Metadata } from "next";
import BrandGuidelines from "./_components/BrandGuidelines";

export const metadata: Metadata = {
  title: "Brend smernice — Enigma Digital",
  description: "Zvanične smernice i vizuelni identitet Enigma Digital brenda.",
  alternates: {
    canonical: "/brand",
  },
  openGraph: {
    title: "Brend smernice — Enigma Digital",
    description: "Zvanične smernice i vizuelni identitet Enigma Digital brenda.",
    type: "website",
    locale: "sr_RS",
    url: "/brand",
  },
};

export default function Page() {
  return <BrandGuidelines />;
}

