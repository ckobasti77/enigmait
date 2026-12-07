import type { Metadata } from "next";

import { OG_IMAGE, SITE_NAME, withSiteName } from "@/constants/site";

import DvisionPasswordGate from "./_components/DvisionPasswordGate";
import DvisionPricingView from "./_components/DvisionPricingView";
import { hasValidDvisionSession } from "./_lib/auth";
import { fetchLatestDvisionSelection } from "./actions";

export const dynamic = "force-dynamic";

const DESCRIPTION =
  "Privatna ponuda za DVision launch program: Starter, Pro i Ultra — brending, web platforma i marketing retainer.";

export const metadata: Metadata = {
  title: "DVision Ponuda",
  description: DESCRIPTION,
  robots: { index: false, follow: false },
  alternates: {
    canonical: "/dvision",
  },
  openGraph: {
    title: withSiteName("DVision Ponuda"),
    description: DESCRIPTION,
    type: "website",
    siteName: SITE_NAME,
    locale: "sr_RS",
    url: "/dvision",
    images: [OG_IMAGE],
  },
};

export default async function DvisionPage() {
  const authed = await hasValidDvisionSession();

  if (!authed) {
    return <DvisionPasswordGate />;
  }

  const initialSelection = await fetchLatestDvisionSelection();
  return <DvisionPricingView initialSelection={initialSelection} />;
}
