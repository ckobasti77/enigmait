import type { ReactNode } from "react";
import Link from "next/link";

type TableRow = string[];

type PolicyTable = {
  headers: string[];
  rows: TableRow[];
};

/** Own overflow container per table, so a wide table scrolls in place and never widens the page. */
function CookieTable({ headers, rows }: PolicyTable) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-theme">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-theme">
            {headers.map((header) => (
              <th
                key={header}
                className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-theme-muted"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={rowIndex !== rows.length - 1 ? "border-b border-theme" : undefined}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-4 py-3 align-top leading-relaxed text-theme-muted first:font-medium first:text-theme-primary"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="relative overflow-hidden rounded-3xl border border-theme theme-card p-6">
      <div className="relative space-y-4">
        <h2 className="text-lg font-semibold text-theme-primary">{title}</h2>
        <div className="space-y-4 text-sm leading-relaxed text-theme-muted">
          {children}
        </div>
      </div>
    </article>
  );
}

export default function CookiePolicy() {
  return (
    <div className="theme-section transition-theme text-theme-primary">
      <section className="site-gutter relative py-24">
        <div
          className="pointer-events-none absolute inset-x-0 -top-32 h-[420px] bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.2),rgba(168,85,247,0.12)_55%,rgba(15,23,42,0)_85%)] blur-[160px]"
          aria-hidden
        />
        <div className="site-container relative flex flex-col gap-12">
          <header className="space-y-6">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.6em] text-cyan-300">
              Politika kolačića
            </span>
            <h1 className="font-aeonik text-4xl font-medium leading-tight md:text-5xl">
              Šta enigmait.rs čuva u tvom pregledaču i zašto
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-theme-muted">
              Bez tvog pristanka postavljamo samo ono što je neophodno da sajt
              radi i da zapamtimo tvoj izbor. Sve ostalo čeka da klikneš.
            </p>
            <div className="rounded-3xl border border-theme theme-card px-5 py-4 text-sm text-theme-muted transition-theme">
              <span className="font-semibold text-theme-primary">
                Poslednja izmena:
              </span>{" "}
              23. avgust 2026.
            </div>
          </header>

          <div className="grid gap-6">
            <Section title="1. Ko obrađuje podatke">
              <p>
                Sajt <span className="font-medium text-theme-primary">enigmait.rs</span>{" "}
                održava <span className="font-medium text-theme-primary">Enigma Digital</span>.
              </p>
              <p>
                Za pitanja o kolačićima i ličnim podacima:{" "}
                <span className="font-medium text-theme-primary">office@enigmait.rs</span>.
              </p>
              <p className="rounded-2xl border border-theme theme-card-muted px-4 py-3 text-theme-muted">
                <span className="font-semibold text-theme-primary">
                  [DOPUNITI PO REGISTRACIJI]
                </span>{" "}
                — kada firma bude registrovana, ovde se dodaju pun poslovni
                naziv, sedište, matični broj i PIB. Do tada ovaj odeljak
                ostaje ovakav, isti kao na stranici Politika privatnosti.
              </p>
            </Section>

            <Section title="2. Šta su kolačići i slične tehnologije">
              <p>
                Kolačići su male datoteke koje sajt smešta u tvoj pregledač.
                Pored njih koristimo i <code className="text-theme-primary">localStorage</code> —
                prostor u pregledaču koji radi slično, ali podatak ostaje dok
                ga sam ne obrišeš.
              </p>
              <p>
                Bez tvog pristanka postavljamo{" "}
                <span className="font-medium text-theme-primary">
                  samo ono što je neophodno da sajt radi i da zapamtimo tvoj
                  izbor
                </span>
                . Sve ostalo čeka da klikneš.
              </p>
            </Section>

            <Section title="3. Kategorije">
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-theme-primary">
                    3.1 Neophodni — uvek aktivni
                  </h3>
                  <p>
                    Bez njih sajt ne može da radi ispravno. Za njih se
                    pristanak ne traži.
                  </p>
                  <CookieTable
                    headers={["Naziv", "Vrsta", "Ko postavlja", "Svrha", "Trajanje"]}
                    rows={[
                      [
                        "enigma_consent_v1",
                        "localStorage",
                        "Enigma Digital",
                        "Pamti tvoj izbor o kolačićima, da te ne pitamo pri svakoj poseti",
                        "Do brisanja podataka pregledača",
                      ],
                    ]}
                  />
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-theme-primary">
                    3.2 Analitika — samo uz pristanak
                  </h3>
                  <p>
                    Pomažu nam da vidimo koliko ljudi dolazi na sajt i koje
                    stranice čitaju. Postavlja ih{" "}
                    <span className="font-medium text-theme-primary">
                      Google Analytics 4
                    </span>{" "}
                    (Google Ireland Limited / Google LLC).
                  </p>
                  <CookieTable
                    headers={["Naziv", "Vrsta", "Svrha", "Trajanje"]}
                    rows={[
                      ["_ga", "kolačić", "Razlikovanje posetilaca", "2 godine"],
                      ["_ga_[ID]", "kolačić", "Održavanje stanja sesije", "2 godine"],
                    ]}
                  />
                  <p>
                    Dok ne pristaneš, Google Analytics se{" "}
                    <span className="font-medium text-theme-primary">
                      ne učitava uopšte
                    </span>
                    , a Google Consent Mode je podešen na odbijeno za
                    skladištenje podataka o analitici i oglasima.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-theme-primary">
                    3.3 Marketing — samo uz pristanak
                  </h3>
                  <p>
                    Služe za merenje uspešnosti naših oglasa. Postavlja ih{" "}
                    <span className="font-medium text-theme-primary">
                      Meta Pixel
                    </span>{" "}
                    (Meta Platforms Ireland Limited).
                  </p>
                  <CookieTable
                    headers={["Naziv", "Vrsta", "Svrha", "Trajanje"]}
                    rows={[
                      [
                        "_fbp",
                        "kolačić",
                        "Prepoznavanje pregledača radi merenja oglasa",
                        "3 meseca",
                      ],
                      [
                        "_fbc",
                        "kolačić",
                        "Čuva podatak o kliku na Meta oglas (fbclid)",
                        "3 meseca",
                      ],
                    ]}
                  />
                  <p>
                    Dok ne pristaneš, Meta Pixel se{" "}
                    <span className="font-medium text-theme-primary">
                      ne učitava uopšte
                    </span>
                    .
                  </p>
                </div>
              </div>
            </Section>

            <Section title="4. Merenje na strani servera (Conversions API)">
              <p>
                Kada na naš sajt dođeš preko{" "}
                <span className="font-medium text-theme-primary">
                  skraćenog linka
                </span>{" "}
                oblika <code className="text-theme-primary">digital.enigmait.rs/r/...</code>{" "}
                — takve linkove delimo u porukama i objavama — naš server
                prosleđuje Meti podatak o toj poseti preko Conversions API-ja.
              </p>
              <p>
                Tom prilikom se šalju: tvoja IP adresa, podaci o tvom
                pregledaču (user-agent), oznaka klika na oglas (
                <code className="text-theme-primary">fbc</code>) ako
                postoji, i jedinstvena oznaka događaja.
              </p>
              <p>
                IP adresu zadržavamo{" "}
                <span className="font-medium text-theme-primary">
                  samo do trenutka slanja Meti
                </span>
                , nakon čega je brišemo iz svojih zapisa. Za našu internu
                statistiku klikova čuvamo isključivo{" "}
                <span className="font-medium text-theme-primary">
                  nepovratan heš
                </span>{" "}
                adrese, iz kojeg se original ne može rekonstruisati.
              </p>
              <p>
                Ta oznaka događaja služi da se poseta izmerena na serveru i
                poseta izmerena u pregledaču spoje u{" "}
                <span className="font-medium text-theme-primary">jedan</span>{" "}
                događaj umesto da se broje dvaput.
              </p>
            </Section>

            <Section title="5. Kome se podaci prosleđuju">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <span className="font-medium text-theme-primary">Google</span>{" "}
                  (Google Ireland Limited, Irska) — usluga Google Analytics 4
                </li>
                <li>
                  <span className="font-medium text-theme-primary">Meta</span>{" "}
                  (Meta Platforms Ireland Limited, Irska) — Meta Pixel i
                  Conversions API
                </li>
              </ul>
              <p>
                Obe kompanije podatke mogu obrađivati i van Srbije i
                Evropskog ekonomskog prostora, uključujući Sjedinjene
                Američke Države, uz mehanizme prenosa koje same primenjuju.
              </p>
              <p>
                Podatke ne prodajemo i ne ustupamo trećim licima izvan
                navedenih usluga.
              </p>
            </Section>

            <Section title="6. Kako da promeniš ili povučeš pristanak">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Na sajtu, u podnožju svake stranice, klikni{" "}
                  <span className="font-medium text-theme-primary">
                    „Podešavanja kolačića"
                  </span>{" "}
                  i promeni izbor. Kada povučeš pristanak, brišemo{" "}
                  <code className="text-theme-primary">_fbp</code>,{" "}
                  <code className="text-theme-primary">_fbc</code> i{" "}
                  <code className="text-theme-primary">_ga</code> kolačiće.
                </li>
                <li>
                  U svom pregledaču možeš obrisati sve kolačiće i podatke
                  sajta, čime se briše i zapis o tvom izboru — pri sledećoj
                  poseti banner se pojavljuje ponovo.
                </li>
                <li>
                  Blokiranje neophodnih kolačića može narušiti rad sajta.
                </li>
              </ul>
            </Section>

            <Section title="7. Tvoja prava">
              <p>
                U skladu sa Zakonom o zaštiti podataka o ličnosti imaš pravo
                da:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>tražiš pristup podacima koje o tebi obrađujemo,</li>
                <li>tražiš ispravku netačnih podataka,</li>
                <li>tražiš brisanje podataka,</li>
                <li>tražiš ograničenje obrade,</li>
                <li>uložiš prigovor na obradu,</li>
                <li>
                  opozoveš pristanak u svakom trenutku, bez posledica po
                  obradu koja je do tada vršena na osnovu tog pristanka.
                </li>
              </ul>
              <p>
                Zahtev šalji na{" "}
                <span className="font-medium text-theme-primary">office@enigmait.rs</span>.
              </p>
              <p>
                Ako smatraš da obrađujemo tvoje podatke suprotno propisima,
                možeš podneti pritužbu{" "}
                <span className="font-medium text-theme-primary">
                  Povereniku za informacije od javnog značaja i zaštitu
                  podataka o ličnosti
                </span>
                , Bulevar kralja Aleksandra 15, 11120 Beograd.
              </p>
            </Section>

            <Section title="8. Veza sa Politikom privatnosti">
              <p>
                Ova politika pokriva samo kolačiće i slične tehnologije u
                tvom pregledaču. Širu obradu ličnih podataka — pravni osnov,
                rokove čuvanja, međunarodne prenose i tvoja prava u punom
                obimu — opisuje{" "}
                <Link href="/privacy" className="font-medium text-theme-primary underline">
                  Politika privatnosti
                </Link>
                .
              </p>
              <p>
                Ako se dve politike razilaze u nečemu, greška je naša i
                ispravljamo je; javi nam na office@enigmait.rs.
              </p>
            </Section>

            <Section title="9. Izmene ove politike">
              <p>
                Politiku menjamo kada se promeni ono što sajt stvarno radi.
                Datum poslednje izmene stoji na vrhu.
              </p>
            </Section>
          </div>

          <footer className="site-gutter rounded-3xl border border-theme theme-card py-5 text-sm text-theme-muted transition-theme">
            <p>
              Pitanja o ovoj politici ili zahtev vezan za tvoje podatke pošalji
              na{" "}
              <span className="font-medium text-theme-primary">office@enigmait.rs</span>.
            </p>
          </footer>
        </div>
      </section>
    </div>
  );
}
