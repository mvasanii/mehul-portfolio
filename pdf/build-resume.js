// Builds assets/Mehul-Vasani-Resume.pdf from pdf/resume-print.html.
// Run from the repo root: node pdf/build-resume.js   (needs Playwright with Chromium)
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const src = 'file://' + path.resolve(__dirname, 'resume-print.html');
  const out = path.resolve(__dirname, '..', 'assets', 'Mehul-Vasani-Resume.pdf');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(src, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true });
  await browser.close();
  console.log('Wrote', out);
})();
