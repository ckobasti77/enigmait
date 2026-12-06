import type { Metadata } from "next";
import type { ReactNode } from "react";

// Covers the /services index (a client page that cannot export its own
// metadata); every detail page overrides with buildServiceMetadata.
// Deliberately NO `title` here: a plain-string title in a layout drops the root
// title template (`%s — SITE_NAME`) for every child segment, so service
// detail pages would lose the brand name. `services/page.tsx` owns the index title.
export const metadata: Metadata = {
  description:
    "Web development, UI/UX dizajn, mobilne aplikacije, SEO i GEO, brending i društvene mreže — šest disciplina, jedan tim.",
};

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return (
    <div data-service-layout className="relative min-h-screen">
      {children}
    </div>
  );
}
