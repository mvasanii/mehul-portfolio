# Mehul Vasani: portfolio website

A single-page personal portfolio. Plain HTML, CSS and a little JavaScript. No build step.

## Files
- `index.html`: the whole site
- `assets/mehul.jpg`: profile photo
- `assets/favicon.svg`: browser tab icon
- `assets/Mehul-Vasani-Portfolio.pdf`: the downloadable PDF version of the site
- `pdf/portfolio-print.html` and `pdf/build.js`: source and build script for that PDF (not deployed)

## Update the PDF
When you change content in `index.html`, make the same change in `pdf/portfolio-print.html`, then run `node pdf/build.js` (needs Node and Playwright).

## Preview locally
Open `index.html` in a browser.

## Deploy
- **Vercel:** import this repo, framework "Other", no build command, output directory `/`.
- **GitHub Pages:** Settings > Pages > Deploy from branch `main`, folder `/ (root)`.

## Versions
Each release gets a version: V0.1, V0.2 and so on.
1. Update the version in the `index.html` footer
2. Add notes to `CHANGELOG.md`
3. Commit, then tag it: `git tag -a v0.2 -m "V0.2"` and push with `git push --tags`
