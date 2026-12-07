// tools/build-dvision-pdfs.mjs — generates the 3 single-page A4 PDF offers
// (dvision-starter.pdf, dvision-pro.pdf, dvision-ultra.pdf) directly from
// `app/(pages)/dvision/_components/pricing-data.ts`.
//
// Structure per client brief:
//   1. ENIGMA IT header
//   2. Naziv paketa (+ tier badge)
//   3. Cilj paketa
//   4. Šta dobijate u paketu (Brending, Web sajt, Marketing)
//   5. Cena na dnu (komponente + 3 meseca −10% i Godišnje −20%)
//
// Usage:
//   node tools/build-dvision-pdfs.mjs [--preview-dir /path/to/pngs]
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const ROOT = resolve(import.meta.dirname, "..");
const OUT_DIR = resolve(ROOT, "public/assets/downloads");
mkdirSync(OUT_DIR, { recursive: true });

const argv = process.argv.slice(2);
const opt = (name, def = null) => {
  const i = argv.indexOf("--" + name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const previewDir = opt("preview-dir", null);
if (previewDir) mkdirSync(previewDir, { recursive: true });

function findChrome() {
  const explicit = opt("exe", null);
  if (explicit) return explicit;
  const candidates = [
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/opt/playwright/chromium-1255/chrome-linux64/chrome",
  ];
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  return undefined;
}

// 1) Bundle pricing-data.ts into a disposable temp module
const tempBundle = join(tmpdir(), `dvision-pricing-data-${process.pid}.mjs`);
execFileSync(
  resolve(ROOT, "node_modules/.bin/esbuild"),
  [
    resolve(ROOT, "app/(pages)/dvision/_components/pricing-data.ts"),
    "--bundle",
    "--format=esm",
    "--platform=node",
    `--outfile=${tempBundle}`,
    "--log-level=error",
  ],
  { stdio: "inherit" }
);

const { TIERS, computePricing, formatEu, meseci } = await import(
  pathToFileURL(tempBundle).href
);
rmSync(tempBundle, { force: true });

// 2) Embed local Inter (full Serbian Latin-Extended) + Microgramma (wordmark)
const b64 = (p) => readFileSync(resolve(ROOT, p)).toString("base64");
const FONT_CSS = `
@font-face{font-family:'Inter';src:url(data:font/ttf;base64,${b64("public/assets/fonts/inter/Inter-Regular.ttf")}) format('truetype');font-weight:400;font-style:normal;font-display:block;}
@font-face{font-family:'Inter';src:url(data:font/ttf;base64,${b64("public/assets/fonts/inter/Inter-SemiBold.ttf")}) format('truetype');font-weight:600;font-style:normal;font-display:block;}
@font-face{font-family:'Inter';src:url(data:font/ttf;base64,${b64("public/assets/fonts/inter/Inter-Bold.ttf")}) format('truetype');font-weight:700;font-style:normal;font-display:block;}
@font-face{font-family:'Microgramma';src:url(data:font/otf;base64,${b64("public/assets/fonts/microgramma-d-extended-bold.otf")}) format('opentype');font-weight:700;font-style:normal;font-display:block;}
`;

const ACCENTS = {
  sky: { bright: "#38bdf8", deep: "#0369a1", pillInk: "#04121f" },
  cyan: { bright: "#22d3ee", deep: "#0e7490", pillInk: "#04131c" },
  violet: { bright: "#a78bfa", deep: "#6d28d9", pillInk: "#15051f" },
};

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

function buildHtml(tier) {
  const a = ACCENTS[tier.accent] || ACCENTS.cyan;
  const launch = computePricing(tier, "launch");
  const yearly = computePricing(tier, "yearly");

  const badge = tier.badge
    ? `<span class="badge">${esc(tier.badge)}</span>`
    : "";

  const sectionsHtml = tier.pdfSections
    .map(
      (sec, idx) => `
      <div class="pillar">
        <div class="pillar-head">
          <div class="pillar-title">
            <span class="pillar-dot"></span>
            <span>${esc(sec.title)}</span>
          </div>
          <span class="pillar-num">${String(idx + 1).padStart(2, "0")}</span>
        </div>
        <ul class="pillar-list">
          ${sec.items
            .map(
              (item) =>
                `<li><span class="tick">✓</span><span>${esc(item)}</span></li>`
            )
            .join("\n          ")}
        </ul>
      </div>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="sr">
<head>
<meta charset="utf-8">
<title>ENIGMA IT · ${esc(tier.name)}</title>
<style>
${FONT_CSS}
:root{
  --bright:${a.bright};
  --deep:${a.deep};
  --pill-ink:${a.pillInk};
  --tint:color-mix(in srgb, var(--bright) 7%, #ffffff);
  --tint-strong:color-mix(in srgb, var(--bright) 12%, #ffffff);
  --line:color-mix(in srgb, var(--bright) 30%, #ffffff);
  --ink:#0f172a;
  --body:#334155;
  --muted:#64748b;
  --border:#e2e8f0;
}
@page{size:A4;margin:11mm 12mm 11mm 12mm;}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact;}
*{box-sizing:border-box;}
body{
  margin:0;
  font-family:'Inter',system-ui,sans-serif;
  font-size:9.8pt;
  line-height:1.42;
  color:var(--body);
  background:#ffffff;
}
.sheet{
  width:186mm;
  min-height:266mm;
  margin:0 auto;
  display:flex;
  flex-direction:column;
}
h1,h2,p{margin:0;}
ul{margin:0;padding:0;list-style:none;}

/* 1. Brand header */
.brand-row{
  display:flex;
  align-items:center;
  gap:5mm;
}
.wordmark{
  font-family:'Microgramma','Inter',sans-serif;
  font-weight:700;
  font-size:10pt;
  letter-spacing:.34em;
  color:var(--ink);
  white-space:nowrap;
}
.brand-rule{
  flex:1;
  height:.5mm;
  background:linear-gradient(90deg, var(--bright), color-mix(in srgb, var(--bright) 18%, #ffffff));
  border-radius:1mm;
}

/* 2. Package Title */
.hero{
  margin-top:5.5mm;
}
.title-row{
  display:flex;
  align-items:center;
  gap:4mm;
  flex-wrap:wrap;
}
.pkg-name{
  font-family:'Inter',sans-serif;
  font-size:28pt;
  font-weight:700;
  letter-spacing:-.025em;
  color:var(--deep);
  line-height:1.08;
}
.badge{
  display:inline-block;
  background:var(--bright);
  color:var(--pill-ink);
  font-size:8pt;
  font-weight:700;
  letter-spacing:.14em;
  text-transform:uppercase;
  padding:1.5mm 4mm;
  border-radius:99mm;
}
.tagline{
  margin-top:2.8mm;
  font-size:10.5pt;
  color:var(--muted);
  max-width:168mm;
  line-height:1.48;
}

/* 3. Cilj paketa */
.goal-box{
  margin-top:6mm;
  background:var(--tint);
  border:.35mm solid var(--line);
  border-left:1.3mm solid var(--bright);
  border-radius:3mm;
  padding:4.2mm 5.5mm;
}
.goal-label{
  font-size:8pt;
  font-weight:700;
  letter-spacing:.18em;
  text-transform:uppercase;
  color:var(--deep);
}
.goal-text{
  margin-top:1.6mm;
  font-size:10.2pt;
  font-weight:600;
  color:var(--ink);
  line-height:1.48;
}

/* 4. Šta dobijate u paketu */
.scope{
  margin-top:5.5mm;
  flex:1;
}
.sec-head{
  display:flex;
  align-items:center;
  gap:3mm;
  margin-bottom:3.2mm;
}
.sec-bar{
  width:7mm;
  height:1.3mm;
  background:var(--bright);
  border-radius:1mm;
}
.sec-head h2{
  font-size:12.2pt;
  font-weight:700;
  color:var(--ink);
  letter-spacing:-.01em;
}

.pillars{
  display:flex;
  flex-direction:column;
  gap:3mm;
}
.pillar{
  border:.3mm solid var(--border);
  border-radius:3mm;
  padding:3.4mm 4.6mm;
  background:#ffffff;
  break-inside:avoid;
}
.pillar-head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:3mm;
  padding-bottom:2.2mm;
  margin-bottom:2.2mm;
  border-bottom:.25mm solid #f1f5f9;
}
.pillar-title{
  display:flex;
  align-items:center;
  gap:2.4mm;
  font-size:10.5pt;
  font-weight:700;
  color:var(--ink);
}
.pillar-dot{
  width:2.2mm;
  height:2.2mm;
  border-radius:.6mm;
  background:var(--bright);
  flex:none;
}
.pillar-num{
  font-size:8.5pt;
  font-weight:700;
  color:var(--deep);
  opacity:.75;
}
.pillar-list li{
  display:flex;
  gap:2.4mm;
  font-size:9.7pt;
  color:var(--body);
  padding:.75mm 0;
  line-height:1.42;
}
.tick{
  color:var(--deep);
  font-weight:700;
  flex:none;
}

/* 5. Cena na dnu */
.pricing-footer{
  margin-top:7mm;
  border:.35mm solid var(--line);
  border-radius:3.5mm;
  overflow:hidden;
  background:#ffffff;
  break-inside:avoid;
}
.pricing-components{
  display:grid;
  grid-template-columns:1fr 1fr 1.25fr;
  background:#f8fafc;
  border-bottom:.3mm solid var(--border);
  padding:3.4mm 5mm;
  gap:4mm;
}
.comp-label{
  font-size:7.6pt;
  font-weight:700;
  text-transform:uppercase;
  letter-spacing:.14em;
  color:var(--muted);
}
.comp-val{
  margin-top:1mm;
  font-size:11.5pt;
  font-weight:700;
  color:var(--ink);
  font-variant-numeric:tabular-nums;
}
.comp-sub{
  font-size:8.2pt;
  font-weight:400;
  color:var(--muted);
}

.pricing-totals{
  display:grid;
  grid-template-columns:1fr 1fr;
}
.total-col{
  padding:4.2mm 5mm;
}
.total-col.yearly{
  background:var(--tint);
  border-left:.3mm solid var(--line);
}
.total-head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:2mm;
}
.total-period{
  font-size:8.5pt;
  font-weight:700;
  text-transform:uppercase;
  letter-spacing:.12em;
  color:var(--ink);
}
.disc-pill{
  display:inline-block;
  border-radius:99mm;
  padding:.8mm 2.6mm;
  font-size:7.8pt;
  font-weight:700;
  background:var(--bright);
  color:var(--pill-ink);
}
.disc-pill.subtle{
  background:var(--tint-strong);
  color:var(--deep);
  border:.25mm solid var(--line);
}
.total-nums{
  margin-top:2.2mm;
  display:flex;
  align-items:baseline;
  justify-content:space-between;
  gap:3mm;
  font-variant-numeric:tabular-nums;
}
.base-strike{
  font-size:10.5pt;
  font-weight:600;
  color:#94a3b8;
  text-decoration:line-through;
}
.final-price{
  font-size:18pt;
  font-weight:700;
  color:var(--deep);
  letter-spacing:-.02em;
  line-height:1;
}
.total-note{
  margin-top:1.5mm;
  font-size:8pt;
  color:var(--muted);
}

.legal-foot{
  margin-top:3.5mm;
  display:flex;
  align-items:center;
  justify-content:space-between;
  font-size:8pt;
  color:var(--muted);
}
.legal-mark{
  font-family:'Microgramma','Inter',sans-serif;
  font-weight:700;
  font-size:7.5pt;
  letter-spacing:.26em;
  color:var(--muted);
}
</style>
</head>
<body>
<div class="sheet">

  <header class="brand-row">
    <span class="wordmark">ENIGMA IT</span>
    <span class="brand-rule"></span>
  </header>

  <section class="hero">
    <div class="title-row">
      <h1 class="pkg-name">${esc(tier.name)}</h1>
      ${badge}
    </div>
    <p class="tagline">${esc(tier.tagline)}</p>
  </section>

  <section class="goal-box">
    <div class="goal-label">Cilj paketa</div>
    <p class="goal-text">${esc(tier.goal)}</p>
  </section>

  <section class="scope">
    <div class="sec-head">
      <span class="sec-bar"></span>
      <h2>Šta dobijate u paketu</h2>
    </div>
    <div class="pillars">
      ${sectionsHtml}
    </div>
  </section>

  <section class="pricing-footer">
    <div class="pricing-components">
      <div>
        <div class="comp-label">Brending</div>
        <div class="comp-val">${formatEu(tier.branding)} €</div>
      </div>
      <div>
        <div class="comp-label">Web sajt</div>
        <div class="comp-val">${formatEu(tier.website)} €</div>
      </div>
      <div>
        <div class="comp-label">Marketing · mesečno</div>
        <div class="comp-val">${formatEu(tier.marketingMonthly)} € <span class="comp-sub">/ mes</span></div>
      </div>
    </div>

    <div class="pricing-totals">
      <div class="total-col">
        <div class="total-head">
          <span class="total-period">Paket · ${launch.months} ${meseci(launch.months)}</span>
          <span class="disc-pill subtle">−${launch.discountPercent}%</span>
        </div>
        <div class="total-nums">
          <span class="base-strike">${formatEu(launch.baseTotal)} €</span>
          <span class="final-price">${formatEu(launch.finalTotal)} €</span>
        </div>
        <div class="total-note">Ušteda ${formatEu(launch.savings)} € · plaća se odjednom</div>
      </div>

      <div class="total-col yearly">
        <div class="total-head">
          <span class="total-period">Godišnje · ${yearly.months} ${meseci(yearly.months)}</span>
          <span class="disc-pill">−${yearly.discountPercent}%</span>
        </div>
        <div class="total-nums">
          <span class="base-strike">${formatEu(yearly.baseTotal)} €</span>
          <span class="final-price">${formatEu(yearly.finalTotal)} €</span>
        </div>
        <div class="total-note">Ušteda ${formatEu(yearly.savings)} € · plaća se odjednom</div>
      </div>
    </div>
  </section>

  <footer class="legal-foot">
    <span>Sve cene su u EUR, bez PDV-a · office@enigmait.rs</span>
    <span class="legal-mark">ENIGMA IT</span>
  </footer>

</div>
</body>
</html>`;
}

// 3) Render the 3 single-page PDFs (+ optional PNG previews)
const browser = await chromium.launch({
  executablePath: findChrome(),
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  for (const tier of TIERS) {
    const html = buildHtml(tier);
    const outPath = resolve(OUT_DIR, `dvision-${tier.id}.pdf`);
    const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
    try {
      await page.setContent(html, { waitUntil: "networkidle" });
      if (previewDir) {
        await page.screenshot({
          path: resolve(previewDir, `pdf-${tier.id}.png`),
          fullPage: true,
        });
      }
      await page.emulateMedia({ media: "print" });
      await page.waitForTimeout(250);
      await page.pdf({
        path: outPath,
        format: "A4",
        printBackground: true,
        preferCSSPageSize: true,
      });
      console.log(`✓ wrote ${outPath}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
