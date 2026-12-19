# Guidelines for AI agents and contributors

These rules apply to anyone changing this repository, human or AI. Read them before editing.

## What this is

Lai-Tze Fan’s personal academic website, served by GitHub Pages at https://laitzefan.github.io/ from the `main` branch. It shares its design and approach with the U&AI Lab website (`uai-lab/uai-lab.github.io`). There is no build step, framework, or package manager. Anything on `main` is live within minutes, so treat every push as a publication.

## Where things go

- **Content changes go in the `data/` files only**: `home.js`, `biography.js`, `research.js`, `cv.js`, `resources.js`, `news.js`. Each sets one part of `window.SITE`. Do not hard-code content into HTML or JS.
- `assets/js/pages.js` says which sections go on each page, and holds the menu. Change it only for real layout changes.
- **The design is shared.** Styles, fonts, the header, footer, cards, scrolling rows, photo viewer, icons, and search come from https://github.com/uai-lab/site-template, which both this site and uai-lab.github.io load live. Change the design there, and it changes on both sites. `assets/css/theme.css` holds the few choices for this site only (text font, logo).
- The `.html` files are near-identical shells that differ only in `data-page` and `<title>`. If you change one shell’s `<head>`, change all of them the same way.
- Images go in `assets/img/`, with lowercase, hyphenated file names.

## Hard rules

1. **Privacy.** Never add personal contact details (personal emails, phone numbers, home addresses), referees’ contact details, student names without their agreement, teaching evaluations, unpublished grant applications, or internal documents. The public email is Dr. Fan’s University of Waterloo address.
2. **No secrets.** Never commit API keys, tokens, passwords, or `.env` files. This repo is public.
3. **No tracking.** No analytics, cookies, trackers, or third-party scripts, fonts, or CDNs. The only exception is the click-to-load players on the News and events page, whose hosts are the only ones listed in `frame-src`.
4. **Content-Security-Policy.** Every `.html` file has a CSP `<meta>` tag that only allows this site’s own files and the shared template (`https://uai-lab.github.io/site-template/`). Do not weaken it, and do not add inline `<script>` blocks or `on…=` event handlers.
5. **Escape all content.** In `pages.js`, wrap every value from the `data/` files or the URL in `esc()` (or `rich()`, `emph()`, `mdInline()`, which escape first) before inserting it into HTML.
6. **Accessibility (WCAG 2.1 AA).** One `h1` per page, semantic landmarks, visible focus, keyboard operation, `alt` text on meaningful images, AA contrast in light and dark mode, and reduced motion respected.
7. **Relative links only** for pages and files on this site.
8. **Keep it static.** No build system, framework, or dependencies.

## Writing style

- The biography, bios, and home page summary are in the **third person** (“Lai-Tze Fan is…”, “Dr. Fan…”).
- **News and events are in the present tense**: “Dr. Fan receives”, not “received”.
- **Always use the Oxford comma**, except in official names that leave it out, such as the School of Social, Political and Historical Research.
- **Italicize titles the MLA way** with asterisks in the `data/` files: `*Masked Making*`. Articles, chapters, and special issues go in “curly quotes”.
- **Em dashes are written as a double hyphen** with no spaces (`AI--and`); the site shows them as —.
- **Curly quotes and apostrophes** in site text: ’ “ ”.
- **Official names**: School of Social, Political and Historical Research; Waterloo.AI Institute; Arts AI Task Force; “Lab” is capitalized when it means the U&AI Lab; Ashley Rose Mehlenbacher with her middle name.
- The Research project texts were copied from the old WordPress site and are still being revised by Dr. Fan. Don’t rewrite them unless asked.

## Before you push

- Preview locally with `python3 -m http.server 8000`, check every page you touched plus the Search page, and confirm the browser console shows no errors or CSP violations.
- Confirm the `data/` file you edited still loads (one missing comma blanks that section, and the console names the file).
- Update `lastUpdated` in `data/home.js` when you change content, and `updated` in `data/cv.js` when you change the CV.
- Commit with the GitHub noreply email so a personal address isn’t public.
