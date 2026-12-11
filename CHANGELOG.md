# Changelog

All notable changes to this website. Versions go V0.1, V0.2, V0.3 and so on.
The current version is also shown in the site footer.

## V0.16 (2026-12-11)
- mArtha screenshots updated to the new V1.38 design (desktop and phone sign-in screens). Version label V1.37 changed to V1.38 on the site and in the portfolio PDF. Other mArtha facts unchanged.

## V0.15 (2026-12-05)
- Recruiter and CXO review fixes.
- New 1-page ATS-friendly resume (assets/Mehul-Vasani-Resume.pdf, built by `node pdf/build-resume.js`). Resume links in hero, Contact and footer.
- Hero numbers now show product results: 60% clients upgraded (6 of 10), 2.2x adoption, 0 rollbacks.
- One job title everywhere: "Senior Product Analyst (Product Owner)". Page title and meta updated.
- Email is now a clickable mailto link (still hidden from bots).
- Phones: smaller photo so name and role show on the first screen; "you are here" pill fixed (07 sections, never peeks over the hero).
- Copy: cases heading "Three problems I owned, and what changed"; Case 1 headline "helped retention"; contact "Let's talk product."; mArtha "37 small releases, each design-approved first"; nav "Toolkit"; RICE label no longer repeats 05.
- Bigger tap areas, no text under 12px, one contrast fix.
- SEO: Person structured data, robots.txt, sitemap.xml, 1200x630 share image (assets/og-card.jpg).
- Fonts self-hosted (assets/fonts), CSP tightened to match. Stale CSS comments cleaned.
- Portfolio PDF updated to match and now reads name first.
- Facts from Mehul: team of 25 and about 10 clients (Experience scope), how problems are found (Case 1, P1), internal pilot at AIT Global offices (Case 3), people management line, Software Engineer job during MCA, Figma in Tools, recommender companies (Tiger Analytics; PMO, AIT Global). Resume now shows the phone number.
- Experience: Sep 2020 to May 2021 shown as "Preparing for product management"; Senior Product Analyst from Sep 2025. Same in both PDFs.
- HR Messaging Suite corrected to 6 of 10 clients (60%), was 65%. Time Tracking: Mehul is the sole owner (was "co-owner"). AIT internal pilot confirmed.

## V0.14 (2026-12-05)
- Toolkit: new "AI tools for work" group with Claude, ChatGPT and Gemini. PDF updated to match.

## V0.13 (2026-12-05)
- Reworked for hiring managers: impact numbers (2.2x, 65%, 37) now in the first screen, under the buttons.
- Clearer role line: "Senior Product Analyst & Product Owner · Enterprise HRMS at AIT Global".
- New section order (7 sections): About, Case studies, Experience, mArtha, How I work (principles + RICE board), Toolkit, Contact.
- Case studies: real numbers (65% of clients upgraded; 0 rollbacks across 2 major releases) and a "Shows" skills line on each.
- Experience: Product Manager and Scrum Master duties, pilot-run lesson, and 4 LinkedIn recommendation quotes ("In their words").
- mArtha: new "Plan for the very first use" lesson. How I work: cross-functional line in P4.
- Education uses full degree names. PDF updated to match (7 pages).

## V0.12 (2026-12-05)
- New "Download PDF" option: visitors can download the whole portfolio as a clean 6-page A4 PDF.
- Download links in the hero, the Contact section and the footer.
- The PDF has all 8 sections, in a print-friendly light layout with page numbers and clickable links. Email, LinkedIn and website are in the PDF; the mobile number is not.
- PDF source is `pdf/portfolio-print.html`; rebuild with `node pdf/build.js`.
- New mArtha screenshots from V1.37 (desktop and phone sign-in).
- PDF updated with the new mArtha details.

## V0.11 (2026-12-05)
- Updated mArtha (AI projects) to the current app: V1.37 invite-only beta, 37 versions in 9 days, 7 testers.
- New mArtha details: problem and users, latest features, three key decisions, my role and how Claude helped, tech stack and what's next.
- Hero metric now shows 37 versions in 9 days.

## V0.10 (2026-11-30)
- Less text on the page (about 28% fewer words). Design unchanged.
- Shorter About, case study, AI project, prioritisation, principles, experience, toolkit and contact copy.
- Removed repeated blocks: awards row in About, extra At a glance rows, small cards under case studies, mArtha journey cards, mArtha Screens and Build journey in the full case study.

## V0.9 (2026-11-30)
- Back to the V0.7 liquid glass design (V0.8 "plainer look" was rolled back).
- Added mobile number to Contact, with Copy and tap-to-call. Stored reversed in the page so bots can't read it easily.

## V0.8 (2026-11-30, rolled back)
- Tried a plainer, less templated look (new fonts, fewer effects). Rolled back in V0.9.

## V0.7 (2026-11-30)
New liquid glass look with a new colour palette.
- Frosted glass panels: cards, buttons, chips, nav and side rail now have blur, a see-through fill, bright edges and soft depth.
- New colours: Soft Lavender White (#E9E8F8) page, Powder Blue (#8DB9F0) glows and accents, Warm Sunset Peach (#F5B69E) buttons and highlights, deep navy text. Replaces black / white / lime.
- Slowly drifting blue and peach light behind the glass; on desktop a soft light follows the mouse across cards.
- Hero stays black so the photo blends in; RICE board and certification card use navy glass.
- Peach glass Contact panel; favicon updated to peach.

## V0.6 (2026-11-28)
- Removed the scrolling lime strip under the hero.

## V0.5 (2026-11-28)
Raised the design bar.
- Editorial type: Instrument Serif italic accents in the name and every section title.
- Lime marquee band under the hero.
- Image reveals: photo curtain on load, mArtha screenshots wipe in on scroll.
- Case study cards: lime sweep line and arrow on hover.
- Custom cursor and magnetic buttons (desktop with a mouse only).
- Subtle film grain on dark areas.
- New big footer with "Back to top".
- All motion turns off with the reduced-motion setting.

## V0.4 (28 Nov 2026)
- New hero tagline: "Product professional with an engineer's mindset, focused on building solutions users love and businesses rely on."
- Clearer sections: numbered labels (01 to 08), bigger headings with a one-line intro, lime marker line, more spacing, and alternating black, white and charcoal backgrounds
- Large outlined section numbers, a lime line that draws in as each section appears, a 01 to 08 side rail on large screens and a "you are here" bar on phones and tablets

## V0.3 (28 Nov 2026)
- Tagline: "messy" changed to "complex"

## V0.2 (28 Nov 2026)
- New colour scheme: 50% black, 30% white, 20% lime green
- Premium motion: hero entrance, scroll reveals, number count-up, scroll progress line, hover effects (respects reduced motion)
- Phone and tablet menu; checked at 8 screen sizes from 320 px to 1920 px
- Security headers (CSP, HSTS, frame blocking, nosniff, referrer and permissions policy); all scripts moved to one file
- Email hidden from bots
- Revenue figure removed
- mArtha: real app screenshots, screens gallery and lessons in my own words
- SAFe POPM: Verify on Credly button and credential ID
- Vercel Web Analytics
- Full test pass: accessibility fixes (contrast, keyboard-scrollable tables, labels), faster loading (smaller images, lighter fonts, preloaded photo)
- Site address changed to https://mvasani.vercel.app/

## V0.1 (28 Nov 2026)
First public version, live at https://mvasani.vercel.app/

- Personal hero with photo, name, intro and SAFe 6.0 POPM certification badge
- About me section with an "At a glance" card
- Impact highlights: 2.2x adoption, 65% faster processing, 6+ years
- Three case studies: HR Messaging Suite, Time Tracking adoption, safe critical releases
- AI projects: mArtha case study (idea to test release)
- Interactive RICE prioritisation board with sample backlog items
- Working principles, career journey, skills, certification, awards and education
- Contact via email and LinkedIn (no phone number)
- Link previews, page title for search and "MV" tab icon
