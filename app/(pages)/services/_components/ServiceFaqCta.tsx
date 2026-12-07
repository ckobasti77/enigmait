import { ArrowUpRight } from "lucide-react";

import { Card } from "@/components/ui/card";
import CtaButton from "@/components/ui/cta-button";

/**
 * The page's closing invitation, for the reader the FAQ didn't answer:
 * framed inside Enigma IT's cursor-reactive hairline Card with soft ambient
 * glow behind it so the closing CTA carries the exact same material craft as
 * the rest of the site.
 */
export default function ServiceFaqCta() {
  return (
    <section className="site-gutter relative py-20 transition-theme sm:py-24">
      <div className="site-container">
        <div className="service-faq-cta">
          <span aria-hidden className="service-faq-cta-glow glow-accent" />
          <Card
            cursorGlow
            className="relative z-10 mx-auto w-full max-w-3xl px-6 py-10 text-center sm:px-12 sm:py-12"
          >
            <div className="service-faq-cta-body mx-auto">
              <span className="block text-xs font-semibold uppercase tracking-[0.5em] text-[var(--card-trace)]">
                Sledeći korak
              </span>
              <h2 className="mt-4 text-2xl leading-snug text-balance text-theme-primary md:text-3xl">
                Imate specifično pitanje?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-theme-muted">
                Pišite nam i dobićete jasan odgovor.
              </p>
              <div className="mt-8 flex justify-center">
                <CtaButton href="/contact" size="lg">
                  Pitajte nas
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </CtaButton>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
