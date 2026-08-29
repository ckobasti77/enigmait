Implementiraj novi copy iz `ENIGMA_COPY_v3.md` u ovaj repo (enigmait).

## Kontekst

`ENIGMA_COPY_v3.md` je u korenu repoa. To je kompletan novi tekst za ceo sajt, pisan za vlasnika
firme u Srbiji koji nije tehnicko lice. Zamenjuje postojeci copy koji je americki agencijski tekst
masinski preveden na srpski.

Ne izmisljaj tekst. Sve sto ide na sajt stoji u tom fajlu. Ako neceg nema, vidi sekciju
"Nedostajuci podaci" nize.

## Sta se menja

| Fajl | Sta |
|---|---|
| `constants/services/web-development.ts` | ceo sadrzaj iz v3 sekcije 3 |
| `constants/services/ui-ux-design.ts` | v3 sekcija 4 |
| `constants/services/mobile-app-development.ts` | v3 sekcija 5 |
| `constants/services/seo-geo.ts` | v3 sekcija 6 |
| `constants/services/branding.ts` | v3 sekcija 7 |
| `constants/services/social-media.ts` | v3 sekcija 8 |
| `constants/services/seo.ts` | SEO title i description za svih 6 |
| `constants/processSteps.ts` | v3 sekcija 1.4, naslovi faza ostaju, opisi se menjaju |
| `constants/challenges.ts` | v3 sekcija 1.3, svih 5 stavki |
| `constants/navLinks.ts` | v3 sekcija 12, podnaslovi u dropdownu |
| `components/sections/hero/HeroContent.tsx` | v3 sekcija 1.1, pravac B |
| `app/_components/EffectiveSoftware.tsx` | v3 sekcija 1.2, cetiri koraka |
| `app/(pages)/services/page.tsx` | v3 sekcija 2 |
| `app/(pages)/projects/page.tsx` | v3 sekcija 9, samo uvod, kartice projekata NE dirati |
| `app/(pages)/contact/page.tsx` | v3 sekcija 11 |
| `app/(pages)/about/` | nova stranica, v3 sekcija 10 |
| `app/_components/Footer.tsx` | ime brenda, telefon, grad |
| `app/layout.tsx` | metadata i Organization JSON-LD |
| `lib/i18n.ts` | novi `[en, sr]` parovi za svaki novi srpski string |

Ikone (`lucide-react`) zadrzi postojece osim ako naslov stavke vise nema veze sa ikonom. Struktura
tipova iz `constants/services/types.ts` se ne menja. Broj stavki po sekciji ostaje isti (6 sposobnosti,
5 koraka procesa, 4 diferencijatora, 6 isporuka).

## Najvaznije ogranicenje: i18n parovi

`lib/i18n.ts` drzi `englishToSerbianEntries` kao niz `[en, sr]` parova, a `LanguageProvider` menja
cele tekstualne cvorove u DOM-u. Posledica: **svaki novi srpski string mora da dobije svoj par,
inace ta rečenica ostane na srpskom kad posetilac prebaci na engleski.**

Za svaki string koji promenis:
1. obrisi stari par ako se stari srpski tekst vise nigde ne koristi
2. dodaj novi par sa engleskim prevodom koji je pisan kao engleski, ne doslovno preveden sa srpskog
3. pazi na `normalizeText`: razmaci se sazimaju, kose navodnike i crtice normalizuje, pa par mora
   da odgovara tekstu posle normalizacije

Na kraju napravi skriptu `scripts/check-i18n-coverage.mjs` koja:
- izvuce sve korisnicki vidljive srpske stringove iz `constants/` i iz izmenjenih komponenti
- proveri da svaki ima par u `lib/i18n.ts`
- ispise one koji nemaju i zavrsi sa izlaznim kodom 1 ako ih ima

Ta skripta je deo isporuke, ne pomocno sredstvo.

## Nedostajuci podaci: ne izmisljaj

Vlasnik jos nije dao: grad, srpski broj telefona, godinu osnivanja, imena i uloge ljudi, cenovni
prag, maticni broj i PIB.

Gde v3 ima `[GRAD]`, `[BROJ]` i slicno, ostavi doslovno `TODO(copy): grad` u kodu i **nemoj
izmisljati vrednost**. Napravi `COPY-TODO.md` u korenu sa spiskom svih takvih mesta, fajl i linija.

UK telefon `+44 20 4577 1943` ostaje dok ne dobijemo srpski, ali dodaj `TODO(copy)` uz njega na
svakom mestu gde se pojavljuje, ukljucujuci `app/layout.tsx` JSON-LD i `app/(pages)/contact/page.tsx`.

## Pravila pisanja koja vaze i za tebe

v3 je vec proslo kroz humanizer. Ako negde moras sam da napises string koji v3 nema (aria-label,
alt tekst, tekst dugmeta), primeni ista pravila:
- bez em i en crtica, koristi zarez, tacku, dve tacke ili zagrade
- bez nepotkrepljenih brojki
- bez neprevedenog zargona: observability, composable, backlog, stakeholder, rollout, deliverable,
  enablement, touchpoint, always-on, brand-safe, governance
- bez konstrukcije "ne samo X nego Y"

Ako je skil `humanizer` dostupan, pusti kroz njega svaki string koji si sam napisao.

## Redosled

**Faza 0.** Procitaj `ENIGMA_COPY_v3.md` cele. Procitaj `constants/services/types.ts`,
`constants/services/seo.ts`, `lib/i18n.ts` i jedan servisni fajl da vidis oblik. Napravi mapu:
za svaki fajl koji menjas, koje sekcije v3 idu u koja polja, i koliko i18n parova to znaci.
**Stani ovde i pokazi mapu pre nego sto bilo sta izmenis.**

**Faza 1.** Svih 6 servisnih fajlova + `constants/services/seo.ts`. Posle svakog fajla dodaj
odgovarajuce i18n parove, ne ostavljaj to za kraj.

**Faza 2.** Pocetna: hero, cetiri koraka, izazovi, faze procesa.

**Faza 3.** Navigacija, pregled usluga, uvod na projektima, kontakt.

**Faza 4.** Preimenovanje brenda Enigma Digital u Enigma IT u metadata, footeru i JSON-LD-u.
Proveri i `app/(pages)/brand/`, `constants/brand-guidelines.ts` i sve `seo` objekte.

**Faza 5.** Nova `/about` stranica. Prati postojeci obrazac stranica (isti layout primitivi,
`PageHero` ako je odgovarajuci), doda je u navigaciju i u sitemap ako sitemap postoji.
Sadrzaj iz v3 sekcije 10, sa TODO oznakama za ono sto fali.

**Faza 6.** `scripts/check-i18n-coverage.mjs` i `COPY-TODO.md`.

## Provera pre nego sto kazes da je gotovo

```bash
npx tsc --noEmit
npm run lint
npm run build
node scripts/check-i18n-coverage.mjs
```

Plus:
- `grep -rn "[—–]" constants/ app/ components/ --include=*.ts --include=*.tsx` mora da bude prazno
  za fajlove koje si menjao
- pokreni `npm run dev`, otvori `/`, sve tri `/services/*` koje si prve uradio, `/about` i `/contact`,
  prebaci jezik na engleski i nazad, i potvrdi da nema recenice koja je ostala na srpskom
- proveri da FAQ JSON-LD i dalje odgovara vidljivim pitanjima na svakoj servisnoj stranici, jer se
  generise iz istog objekta

Napravi granu `copy-v3` i radi na njoj. Ne pushuj i ne deployuj.

Kad zavrsis, javi sazetak: koliko fajlova, koliko i18n parova dodato i obrisano, i spisak iz
`COPY-TODO.md`.
