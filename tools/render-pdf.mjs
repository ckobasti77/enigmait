// tools/render-pdf.mjs — renders a local HTML file to an A4 PDF using headless
// chromium (playwright-core). Design-agnostic: YOU provide the HTML, it prints it.
//
// Usage:
//   node tools/render-pdf.mjs --html some.html --out public/assets/downloads/x.pdf
// Options:
//   --exe <path>   chromium executable (default: /opt/playwright/chromium-1255/chrome-linux64/chrome)
//   --wait <ms>    extra settle time after load (default: 400)
//   --landscape    landscape orientation (default: portrait)
//
// The PDF gets an A4 page box, backgrounds printed, and a footer with
// page numbers + "ENIGMA IT". Your HTML controls the actual design.
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import { resolve, isAbsolute } from "node:path";

const argv = process.argv.slice(2);
const opt = (name, def) => {
  const i = argv.indexOf("--" + name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const has = (name) => argv.includes("--" + name);

const htmlFile = opt("html");
const outFile = opt("out");
if (!htmlFile || !outFile) {
  console.error(
    "usage: node tools/render-pdf.mjs --html <in.html> --out <out.pdf> [--exe <path>] [--wait <ms>] [--landscape]"
  );
  process.exit(1);
}
const exe = opt("exe", "/opt/playwright/chromium-1255/chrome-linux64/chrome");
const wait = parseInt(opt("wait", "400"), 10);
const htmlPath = isAbsolute(htmlFile) ? htmlFile : resolve(process.cwd(), htmlFile);
const html = readFileSync(htmlPath, "utf8");

const browser = await chromium.launch({
  executablePath: exe,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
try {
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print" });
  if (wait > 0) await page.waitForTimeout(wait);
  const outPath = isAbsolute(outFile) ? outFile : resolve(process.cwd(), outFile);
  await page.pdf({
    path: outPath,
    format: "A4",
    printBackground: true,
    landscape: has("--landscape"),
    margin: { top: "14mm", bottom: "16mm", left: "12mm", right: "12mm" },
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate:
      "<div style='font-size:8px;color:#9aa3ad;width:100%;text-align:center;font-family:system-ui,sans-serif;'><span class='pageNumber'></span> / <span class='totalPages'></span> &nbsp;·&nbsp; ENIGMA IT</div>",
  });
  console.log("wrote", outPath);
} finally {
  await browser.close();
}