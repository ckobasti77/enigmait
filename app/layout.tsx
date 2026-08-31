import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "./_components/Navbar";
import ScrollToTopButton from "./_components/ScrollToTopButton";
import SocialDropdown from "./_components/SocialDropdown";
import Footer from "./_components/Footer";
import VideoBackgroundGlobal from "./_components/VideoBackgroundGlobal";
import localFont from "next/font/local";
import { ThemeProvider } from "./_components/ThemeProvider";
import { ConsentProvider } from "./_components/ConsentProvider";
import CookieConsent from "./_components/CookieConsent";
import ConsentedAnalytics from "./_components/ConsentedAnalytics";
import { LanguageProvider } from "./_components/LanguageProvider";
import SmoothScrollProvider from "./_components/SmoothScrollProvider";
import TextRevealGlobal from "./_components/TextRevealGlobal";
import { GlassFilter } from "@/components/ui/liquid-glass-button";
import {
  TEXT_REVEAL_ARM_SCRIPT,
  buildTextRevealCss,
} from "@/constants/textRevealConfig";
import { EID_CAPTURE_SCRIPT } from "@/constants/metaPixelConfig";
import { CONSENT_DEFAULT_SCRIPT } from "@/constants/consentConfig";

const deltha = localFont({
  src: [
    {
      path: "../public/assets/fonts/Deltha/Deltha.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-deltha",
});

const terminal = localFont({
  src: [
    {
      path: "../public/assets/fonts/terminal-grotesque/terminal-grotesque.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-terminal",
});

const aeonik = localFont({
  src: [
    {
      path: "../public/assets/fonts/aeonik/aeonik-light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/aeonik/aeonik-light-italic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/assets/fonts/aeonik/aeonik-regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/aeonik/aeonik-regular-italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/assets/fonts/aeonik/aeonik-bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/aeonik/aeonik-bold-italic.otf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-aeonik",
});

const brokenConsole = localFont({
  src: [
    {
      path: "../public/assets/fonts/broken-console/broken-console.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/broken-console/broken-console-bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-broken-console",
});

const microgramma = localFont({
  src: [
    {
      path: "../public/assets/fonts/microgramma-d-extended-bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-microgramma",
  display: "swap",
});

import {
  SITE_DEFAULT_DESCRIPTION,
  SITE_DEFAULT_TITLE,
  SITE_NAME,
  OG_IMAGE,
  SITE_URL,
} from "@/constants/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_DEFAULT_TITLE,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DEFAULT_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "sr_RS",
    siteName: SITE_NAME,
    title: SITE_DEFAULT_TITLE,
    description: SITE_DEFAULT_DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: OG_IMAGE.url,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Digitalni proizvodi`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_DEFAULT_TITLE,
    description: SITE_DEFAULT_DESCRIPTION,
    images: ["/icon.png"],
  },
};


// viewport-fit=cover is what makes every env(safe-area-inset-*) in the app
// resolve to a real value - without it the navbar's inset padding and the
// site-gutter safe-area terms all compute to 0. No themeColor on purpose:
// the theme switches by class, and the meta only follows the OS scheme.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr-Latn-RS" suppressHydrationWarning>
      <head>
        {/* Google Consent Mode v2, set to all-denied BEFORE gtag can load (and
            updated to the saved choice for a returning visitor). Must come first
            so consent state exists before any tracker. */}
        <script
          id="consent-default"
          dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_SCRIPT }}
        />
        {/* Shortlinks append ?eid=<id> - the event_id the server already sent
            via the Conversions API. This must run before the Pixel/GA4
            afterInteractive scripts so it can stash the id on window and
            strip it from the URL before either of them reads location. It runs
            unconditionally - it only reads and cleans the URL, storing nothing. */}
        <script
          id="eid-capture"
          dangerouslySetInnerHTML={{ __html: EID_CAPTURE_SCRIPT }}
        />
      </head>
      <body
        className={`${deltha.variable} ${terminal.variable} ${aeonik.variable} ${brokenConsole.variable} ${microgramma.variable} font-aeonik antialiased`}
      >
        {/* Site-wide text reveal, armed before the copy below it parses.
            The stylesheet hides revealable copy and the script is what turns
            that rule on, so a client without JS - or one where the controller
            never mounts - gets plain, visible text. See
            constants/textRevealConfig.ts. */}
        <style dangerouslySetInnerHTML={{ __html: buildTextRevealCss() }} />
        <script dangerouslySetInnerHTML={{ __html: TEXT_REVEAL_ARM_SCRIPT }} />

        {/* One <defs> for every liquid glass CTA on the page. */}
        <GlassFilter />
        <ConsentProvider>
          <LanguageProvider>
            <ThemeProvider>
              <SmoothScrollProvider>
                <div className="app-shell relative isolate min-h-screen">
                  <TextRevealGlobal />
                  <VideoBackgroundGlobal />
                  <div className="relative z-10">
                    <Navbar />
                    <div className="h-full w-full">{children}</div>
                    <Footer />
                    <ScrollToTopButton />
                    {/* Always-on social launcher, anchored bottom-left as the
                        mirror of the bottom-right scroll button. Chrome, so it
                        opts out of the site-wide reveal; its panel unfurls up
                        into the page rather than off the bottom edge. */}
                    <div
                      className="fixed bottom-6 left-6 z-40"
                      data-reveal="off"
                    >
                      <SocialDropdown menuPlacement="up-left" />
                    </div>
                  </div>
                </div>
              </SmoothScrollProvider>
            </ThemeProvider>
          </LanguageProvider>
          <CookieConsent />
          {/* Env decision stays here on the server so the non-public
              META_PIXEL_ID fallback still resolves; consent gating happens
              inside ConsentedAnalytics on the client. */}
          <ConsentedAnalytics
            gaId={process.env.NEXT_PUBLIC_GA_ID}
            pixelId={
              process.env.NEXT_PUBLIC_META_PIXEL_ID || process.env.META_PIXEL_ID
            }
          />
        </ConsentProvider>
      </body>
    </html>
  );
}
