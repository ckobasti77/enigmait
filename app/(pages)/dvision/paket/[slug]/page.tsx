import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { OG_IMAGE, SITE_NAME, withSiteName } from "@/constants/site";

import PackageDetailView from "../../_components/PackageDetailView";
import { PACKAGE_DETAILS, getPackageDetail } from "../../_components/detail-data";

// Next 15/16: dynamic-segment params are async.
type Params = Promise<{ slug: string }>;

// Statically generate the five package pages (1 + 2 + 2).
export function generateStaticParams() {
  return PACKAGE_DETAILS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const detail = getPackageDetail(slug);
  if (!detail) return { title: "Plan" };

  const description = `${detail.name} — ${detail.summary}`.slice(0, 158);
  return {
    title: detail.name,
    description,
    alternates: { canonical: `/dvision/paket/${detail.slug}` },
    openGraph: {
      title: withSiteName(detail.name),
      description,
      type: "website",
      siteName: SITE_NAME,
      locale: "sr_RS",
      url: `/dvision/paket/${detail.slug}`,
      // Next metadata ne spaja duboko: bez images stranica ostaje bez og:image.
      images: [OG_IMAGE],
    },
  };
}

export default async function PackagePage({ params }: { params: Params }) {
  const { slug } = await params;
  const detail = getPackageDetail(slug);
  if (!detail) notFound();
  return <PackageDetailView detail={detail} />;
}