// Builds assets/Mehul-Vasani-Portfolio.pdf from pdf/portfolio-print.html.
// Run from the repo root: node pdf/build.js   (needs Playwright with Chromium)
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const src = 'file://' + path.resolve(__dirname, 'portfolio-print.html');
  const out = path.resolve(__dirname, '..', 'assets', 'Mehul-Vasani-Portfolio.pdf');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(src, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const foot = '<div style="width:100%;font:7px Helvetica,Arial,sans-serif;color:#8A8FAD;padding:0 15mm;display:flex;justify-content:space-between">'
    + '<span>Mehul Vasani &middot; Portfolio &middot; mvasani.vercel.app</span>'
    + '<span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>';
  await page.pdf({
    path: out, format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: foot,
    tagged: true, outline: true
  });
  await browser.close();
  console.log('Wrote', out);
})();
