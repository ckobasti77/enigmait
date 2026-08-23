import type { Metadata } from "next";
import CookiePolicy from "./_components/CookiePolicy";

export const metadata: Metadata = {
  title: "Politika kolačića | Enigma Digital",
  description:
    "Koje kolačiće i slične tehnologije koristi enigmait.rs, čemu služe i kako menjate ili povlačite svoj pristanak.",
};

export default function Page() {
  return <CookiePolicy />;
}
