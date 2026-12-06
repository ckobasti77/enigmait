import type { Metadata } from "next";

import { OG_IMAGE, SITE_NAME, withSiteName } from "@/constants/site";

import DvisionPricingView from "./_components/DvisionPricingView";

const DESCRIPTION =
  "Planovi saradnje za DVision launch program: Starter, Pro i Ultra — brending, launch sajt i marketing retainer, uz jasne cene i godišnju uštedu.";

export const metadata: Metadata = {
  title: "Cenovnik",
  description: DESCRIPTION,
  alternates: {
    canonical: "/dvision",
  },
  openGraph: {
    title: withSiteName("Cenovnik"),
    description: DESCRIPTION,
    type: "website",
    siteName: SITE_NAME,
    locale: "sr_RS",
    url: "/dvision",
    // Next metadata ne spaja duboko: bez images stranica ostaje bez og:image.
    images: [OG_IMAGE],
  },
};

export default function DvisionPage() {
  return <DvisionPricingView />;
}
