// tools/build-dvision-pdfs.mjs — single-command A4 PDF generator for all 5
// DVision launch program packages. Bundles `detail-data.ts` directly so the
// PDFs can never drift from the live pricing/detail pages.
//
// Usage:
//   node tools/build-dvision-pdfs.mjs [--exe /path/to/chrome]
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
const opt = (name, def) => {
  const i = argv.indexOf("--" + name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};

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

// 1) Bundle detail-data.ts into a disposable temp module
const tempBundle = join(tmpdir(), `dvision-detail-data-${process.pid}.mjs`);
execFileSync(
  resolve(ROOT, "node_modules/.bin/esbuild"),
  [
    resolve(ROOT, "app/(pages)/dvision/_components/detail-data.ts"),
    "--bundle",
    "--format=esm",
    "--platform=node",
    `--outfile=${tempBundle}`,
    "--log-level=error",
  ],
  { stdio: "inherit" }
);

const { PACKAGE_DETAILS, PACKAGE_SLUGS } = await import(
  pathToFileURL(tempBundle).href
);
rmSync(tempBundle, { force: true });

// 2) Embed fonts (Inter for Serbian diacritics, Microgramma for display)
const b64 = (p) => readFileSync(resolve(ROOT, p)).toString("base64");
const FONT_CSS = `
@font-face{font-family:'Inter';src:url(data:font/ttf;base64,${b64("public/assets/fonts/inter/Inter-Regular.ttf")}) format('truetype');font-weight:400;font-style:normal;font-display:block;}
@font-face{font-family:'Inter';src:url(data:font/ttf;base64,${b64("public/assets/fonts/inter/Inter-SemiBold.ttf")}) format('truetype');font-weight:600;font-style:normal;font-display:block;}
@font-face{font-family:'Inter';src:url(data:font/ttf;base64,${b64("public/assets/fonts/inter/Inter-Bold.ttf")}) format('truetype');font-weight:700;font-style:normal;font-display:block;}
@font-face{font-family:'Microgramma';src:url(data:font/otf;base64,${b64("public/assets/fonts/microgramma-d-extended-bold.otf")}) format('opentype');font-weight:700;font-style:normal;font-display:block;}
`;

const ACCENTS = {
  sky: { bright: "#38bdf8", deep: "#0369a1", pillInk: "#04121f" },
  cyan: { bright: "#22d3ee", deep: "#0e7490", pillInk: "#06121f" },
  violet: { bright: "#a78bfa", deep: "#6d28d9", pillInk: "#15051f" },
};

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const meseci = (n) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "mesec";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "meseca";
  return "meseci";
};

function buildHtml(p) {
  const a = ACCENTS[p.accent] || ACCENTS.cyan;

  const priceRows = [];
  priceRows.push(`<div class="setup-line">Setup fee · ${fmt(p.oneTime)} €</div>`);
  if (p.hasRetainer) {
    priceRows.push(
      `<div class="retainer-line">Retainer · ${fmt(p.retainerMonthly)} €/mes</div>`
    );
    if (p.billedMonths) {
      priceRows.push(
        `<div class="billed-note">plaća se odjednom · ${p.billedMonths} ${meseci(p.billedMonths)}</div>`
      );
    }
  } else {
    priceRows.push(`<div class="no-retainer">bez mesečne obaveze</div>`);
  }

  const incCards = p.included
    .map(
      (g, idx) => `
      <div class="inc-card">
        <div class="inc-head">
          <div class="inc-title">${esc(g.title)}</div>
          <span class="inc-num">${String(idx + 1).padStart(2, "0")}</span>
        </div>
        <ul class="inc-list">
          ${g.items.map((it) => `<li><span class="tick">✓</span><span>${esc(it)}</span></li>`).join("\n          ")}
        </ul>
      </div>`
    )
    .join("\n");

  const phases = p.phases
    .map(
      (ph) => `
      <div class="phase">
        <div class="rail"><span class="dot"></span></div>
        <div class="p-body">
          <div class="p-head">
            <div class="p-name">${esc(ph.name)}</div>
            <div class="p-window">${esc(ph.window)}</div>
          </div>
          <p class="p-text">${esc(ph.body)}</p>
        </div>
      </div>`
    )
    .join("\n");

  const plines = p.pricingLines
    .map((l) => {
      const cls = l.highlight ? "pline hl" : "pline";
      return `
      <div class="${cls}">
        <div class="pl-label">${esc(l.label)}</div>
        <div class="pl-value">${esc(l.value)}</div>
        ${l.note ? `<div class="pl-note">${esc(l.note)}</div>` : ""}
      </div>`;
    })
    .join("\n");

  const ideal = p.idealFor
    .map((t) => `<div class="ideal-item"><span>${esc(t)}</span></div>`)
    .join("\n");

  const badge = p.badge ? `<span class="badge">${esc(p.badge)}</span>` : "";

  return `<!doctype html>
<html lang="sr">
<head>
<meta charset="utf-8">
<title>ENIGMA IT · ${esc(p.name)}</title>
<style>
${FONT_CSS}
:root{
  --bright:${a.bright};
  --deep:${a.deep};
  --pill-ink:${a.pillInk};
  --tint:color-mix(in srgb, var(--bright) 7%, #ffffff);
  --line:color-mix(in srgb, var(--bright) 28%, #ffffff);
  --ink:#111827;
  --body:#374151;
  --muted:#6b7280;
}
@page{size:A4;}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact;}
*{box-sizing:border-box;}
body{margin:0;font-family:'Inter',system-ui,sans-serif;font-size:10.5pt;line-height:1.45;color:var(--body);background:#fff;}
.sheet{width:186mm;margin:0 auto;padding:0 .5mm;}
h1,h2{margin:0;}
p{margin:0;}
ul{margin:0;padding:0;list-style:none;}

/* --- cover --- */
.brand-row{display:flex;align-items:center;gap:5mm;margin-top:1mm;}
.wordmark{font-family:'Microgramma','Inter',sans-serif;font-weight:700;font-size:10pt;letter-spacing:.34em;color:var(--ink);white-space:nowrap;}
.brand-rule{flex:1;height:.4mm;background:var(--bright);opacity:.6;border-radius:1mm;}
.eyebrow{font-size:8.5pt;font-weight:600;letter-spacing:.28em;text-transform:uppercase;color:var(--muted);margin-top:8mm;}
.pkg-name{font-family:'Microgramma','Inter',sans-serif;font-size:26pt;font-weight:700;letter-spacing:.015em;color:var(--deep);margin-top:3mm;line-height:1.12;}
.tagline{font-size:12pt;color:#4b5563;margin-top:3mm;max-width:154mm;line-height:1.45;}
.badge{display:inline-block;margin-top:4mm;background:var(--bright);color:var(--pill-ink);font-size:8.5pt;font-weight:700;letter-spacing:.14em;text-transform:uppercase;padding:1.7mm 4.6mm;border-radius:99mm;}
.summary{font-size:10.5pt;color:var(--body);margin-top:4.5mm;max-width:162mm;line-height:1.5;}

/* --- sections --- */
.section{margin-top:8.5mm;break-inside:avoid;}
.sec-head{margin-bottom:4mm;break-after:avoid;}
.sec-bar{display:block;width:8mm;height:1.5mm;background:var(--bright);border-radius:1mm;margin-bottom:2.6mm;}
.sec-head h2{font-size:13.5pt;font-weight:700;color:var(--ink);letter-spacing:-.01em;}

/* --- price summary --- */
.price-card{margin-top:8mm;background:var(--tint);border:.3mm solid var(--line);border-left:1.4mm solid var(--bright);border-radius:3mm;padding:4.5mm 6mm;break-inside:avoid;}
.setup-line{font-size:16.5pt;font-weight:700;color:var(--deep);letter-spacing:-.01em;line-height:1.25;}
.retainer-line{font-size:12pt;font-weight:600;color:var(--ink);margin-top:2.4mm;}
.billed-note{font-size:9.5pt;color:var(--muted);margin-top:1.1mm;}
.no-retainer{font-size:10.5pt;color:var(--muted);margin-top:2.4mm;}

/* --- included --- */
.inc-grid{display:grid;grid-template-columns:1fr 1fr;gap:4mm;align-items:start;}
.inc-card{border:.3mm solid #e5e7eb;border-radius:3mm;padding:3.8mm 4.5mm;background:#fff;break-inside:avoid;}
.inc-head{display:flex;align-items:center;justify-content:space-between;gap:2mm;margin-bottom:2.2mm;break-after:avoid;}
.inc-title{font-size:10.5pt;font-weight:700;color:var(--ink);display:flex;align-items:center;gap:2.4mm;}
.inc-title::before{content:'';flex:none;width:2.2mm;height:2.2mm;border-radius:.6mm;background:var(--bright);}
.inc-num{font-size:8.5pt;font-weight:700;color:var(--deep);opacity:.75;}
.inc-list li{display:flex;gap:2.4mm;font-size:10pt;color:var(--body);padding:.75mm 0;line-height:1.4;}
.tick{color:var(--deep);font-weight:700;flex:none;}

/* --- phases timeline --- */
.timeline{margin-top:0;}
.phase{display:grid;grid-template-columns:6mm 1fr;gap:4mm;break-inside:avoid;padding-bottom:3.8mm;}
.phase:last-child{padding-bottom:0;}
.rail{position:relative;}
.rail::before{content:'';position:absolute;left:2.35mm;top:0;bottom:0;width:.5mm;background:color-mix(in srgb, var(--bright) 38%, #ffffff);border-radius:1mm;}
.phase:first-child .rail::before{top:3.3mm;}
.phase:last-child .rail::before{bottom:auto;height:5.1mm;}
.dot{position:absolute;top:1.5mm;left:.85mm;width:3.6mm;height:3.6mm;border-radius:50%;background:var(--bright);box-shadow:0 0 0 1.1mm #fff;}
.p-head{display:flex;align-items:baseline;gap:3mm;flex-wrap:wrap;}
.p-name{font-size:11pt;font-weight:700;color:var(--ink);line-height:1.25;}
.p-window{font-size:8.5pt;font-weight:600;color:var(--deep);letter-spacing:.04em;text-transform:uppercase;}
.p-text{font-size:10pt;color:var(--body);margin-top:1.2mm;max-width:162mm;line-height:1.42;}

/* --- pricing lines --- */
.plines{break-inside:avoid;}
.pline{display:grid;grid-template-columns:1fr auto;gap:.6mm 6mm;padding:2.4mm 0;border-bottom:.3mm solid #eceff3;align-items:baseline;}
.pline:last-child{border-bottom:none;}
.pl-label{font-size:10.5pt;color:#4b5563;}
.pl-value{font-size:11pt;font-weight:600;color:var(--ink);white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums;}
.pl-note{grid-column:1/-1;font-size:8.5pt;color:var(--muted);line-height:1.4;}
.pline.hl{background:var(--tint);border-bottom:none;border-radius:2.5mm;padding:2.8mm 4mm;margin:1.2mm 0;}
.pline.hl .pl-label{font-weight:600;color:var(--ink);}
.pline.hl .pl-value{font-size:13pt;font-weight:700;color:var(--deep);}

/* --- ideal for --- */
.ideal-grid{display:grid;grid-template-columns:1fr 1fr;gap:2.4mm 7mm;}
.ideal-item{display:flex;gap:2.6mm;font-size:10pt;color:var(--body);line-height:1.42;}
.ideal-item::before{content:'';flex:none;width:2mm;height:2mm;margin-top:1.5mm;background:var(--bright);border-radius:.5mm;}

/* --- closing CTA & reassurance footer --- */
.cta{margin-top:8.5mm;background:var(--tint);border:.3mm solid var(--line);border-radius:3mm;padding:5.5mm 6.5mm;break-inside:avoid;}
.cta-top{display:flex;align-items:center;justify-content:space-between;gap:6mm;}
.cta h2{font-size:13.5pt;font-weight:700;color:var(--ink);letter-spacing:-.01em;}
.cta-sub{font-size:9.5pt;color:var(--body);margin-top:1.4mm;max-width:118mm;line-height:1.42;}
.cta-btn{background:var(--bright);color:var(--pill-ink);font-size:10.5pt;font-weight:700;padding:2.6mm 7.5mm;border-radius:99mm;letter-spacing:.02em;white-space:nowrap;}
.cta-meta{margin-top:4mm;padding-top:3mm;border-top:.3mm solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:4mm;font-size:8.5pt;color:var(--muted);}
.cta-mark{font-family:'Microgramma','Inter',sans-serif;font-weight:700;font-size:8.2pt;letter-spacing:.28em;color:var(--deep);white-space:nowrap;}
</style>
</head>
<body>
<div class="sheet">

<header class="cover">
  <div class="brand-row">
    <span class="wordmark">ENIGMA IT</span>
    <span class="brand-rule"></span>
  </div>
  <div class="eyebrow">${esc(p.eyebrow)}</div>
  <h1 class="pkg-name">${esc(p.name)}</h1>
  <p class="tagline">${esc(p.tagline)}</p>
  ${badge}
  <p class="summary">${esc(p.summary)}</p>
</header>

<section class="price-card">
  ${priceRows.join("\n  ")}
</section>

<section class="section">
  <div class="sec-head"><span class="sec-bar"></span><h2>Šta je uključeno</h2></div>
  <div class="inc-grid">
    ${incCards}
  </div>
</section>

<section class="section">
  <div class="sec-head"><span class="sec-bar"></span><h2>Kako izgleda saradnja</h2></div>
  <div class="timeline">
    ${phases}
  </div>
</section>

<section class="section">
  <div class="sec-head"><span class="sec-bar"></span><h2>Cena paketa</h2></div>
  <div class="plines">
    ${plines}
  </div>
</section>

<section class="section">
  <div class="sec-head"><span class="sec-bar"></span><h2>Za koga je ovaj paket</h2></div>
  <div class="ideal-grid">
    ${ideal}
  </div>
</section>

<section class="cta">
  <div class="cta-top">
    <div>
      <h2>Sledeći korak</h2>
      <p class="cta-sub">Zakaži kratki uvodni poziv od 30 minuta. Zajedno procenjujemo obim i usklađujemo tempo sa tvojim kapacitetom, bez pritiska.</p>
    </div>
    <span class="cta-btn">Zakaži poziv</span>
  </div>
  <div class="cta-meta">
    <span>office@enigmait.rs &nbsp;·&nbsp; Sve cene su bez PDV-a, u EUR &nbsp;·&nbsp; Branding 40/30/30</span>
    <span class="cta-mark">ENIGMA IT</span>
  </div>
</section>

</div>
</body>
</html>`;
}

// 3) Render all 5 PDFs via headless Chromium
const browser = await chromium.launch({
  executablePath: findChrome(),
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  for (const slug of PACKAGE_SLUGS) {
    const pkg = PACKAGE_DETAILS.find((x) => x.slug === slug);
    if (!pkg) throw new Error(`Missing package: ${slug}`);
    const html = buildHtml(pkg);
    const outPath = resolve(OUT_DIR, `dvision-${slug}.pdf`);

    const page = await browser.newPage();
    try {
      await page.setContent(html, { waitUntil: "networkidle" });
      await page.emulateMedia({ media: "print" });
      await page.waitForTimeout(300);
      await page.pdf({
        path: outPath,
        format: "A4",
        printBackground: true,
        margin: { top: "14mm", bottom: "16mm", left: "12mm", right: "12mm" },
        displayHeaderFooter: true,
        headerTemplate: "<span></span>",
        footerTemplate:
          "<div style='font-size:8px;color:#9aa3ad;width:100%;text-align:center;font-family:system-ui,sans-serif;'><span class='pageNumber'></span> / <span class='totalPages'></span> &nbsp;·&nbsp; ENIGMA IT</div>",
      });
      console.log(`✓ wrote ${outPath}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
