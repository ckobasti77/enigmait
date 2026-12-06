// tools/render-screenshot.mjs — renders a local HTML file to a full-page PNG
// using headless chromium (playwright-core). Used to QA a PDF design BEFORE
// printing it: build the HTML, screenshot it, eyeball the layout, then render-pdf.
//
// Usage:
//   node tools/render-screenshot.mjs --html pkg.html --out pkg.png [--width 794] [--exe <path>]
//
// --width defaults to 794px (A4 width at 96dpi). The page is emulated as `print`
// media so print CSS applies. Output is a full-page screenshot.
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import { resolve, isAbsolute } from "node:path";

const argv = process.argv.slice(2);
const opt = (name, def) => {
  const i = argv.indexOf("--" + name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};

const htmlFile = opt("html");
const outPng = opt("out");
if (!htmlFile || !outPng) {
  console.error(
    "usage: node tools/render-screenshot.mjs --html <in.html> --out <out.png> [--width 794] [--exe <path>]"
  );
  process.exit(1);
}
const exe = opt("exe", "/opt/playwright/chromium-1255/chrome-linux64/chrome");
const width = parseInt(opt("width", "794"), 10);
// A4 at 96dpi ≈ 794 × 1123px.
const height = Math.round((width * 297) / 210);

const htmlPath = isAbsolute(htmlFile) ? htmlFile : resolve(process.cwd(), htmlFile);
const html = readFileSync(htmlPath, "utf8");

const browser = await chromium.launch({
  executablePath: exe,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
try {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print" });
  await page.waitForTimeout(250);
  const pngPath = isAbsolute(outPng) ? outPng : resolve(process.cwd(), outPng);
  await page.screenshot({ path: pngPath, fullPage: true });
  console.log("wrote", pngPath);
} finally {
  await browser.close();
}