# Lai-Tze Fan: personal website

The academic website of Lai-Tze Fan, Canada Research Chair in Technology and Social Change at the University of Waterloo. It will be served by GitHub Pages at **https://laitzefan.github.io/**.

Its design comes from a [shared template](https://github.com/uai-lab/site-template) that this site and the [U&AI Lab website](https://uai-lab.github.io/) both load live: change the design there, and it changes on both sites. It is a static, accessible site with no build step. Every change pushed to `main` goes live within a minute or two.

- Using an AI coding agent (Claude Code, Copilot, Cursor, etc.)? It should follow [AGENTS.md](AGENTS.md).

## Editing content

**All content lives in the `data/` folder, one file per part of the site.** You never need to touch the HTML.

| File | What it controls |
|---|---|
| [`data/home.js`](data/home.js) | Home page (role, two-line summary, headshot, featured projects) and site-wide details: email, footer links (LinkedIn, Google Scholar, ORCID, TRuST, Waterloo profiles), land acknowledgement, last-updated date |
| [`data/biography.js`](data/biography.js) | Biography page: bio, appointments, editorial roles, teaching, and the 50-, 100-, 250-, and 500-word bios. The page links to the bios as a PDF, `assets/docs/lai-tze-fan-bios.pdf`, so remake the PDF whenever you change a bio. |
| [`data/research.js`](data/research.js) | Research page sections and every project (each gets its own page) |
| [`data/cv.js`](data/cv.js) | The CV, written in Markdown (see below) |
| [`data/resources.js`](data/resources.js) | Resources: tools, teaching materials, and guides |
| [`data/news.js`](data/news.js) | News and events, and the Media section (recordings, interviews, press) |

Each file starts with editing tips. If one file has a typo, only that part of the site goes blank; the rest keeps working.

### The CV

The CV is plain Markdown text inside `data/cv.js`, so you can update it like a text file:

```
## Section heading
### Smaller heading
- **07/2025–present** An entry with its date in the left column.
- [3] An entry without a date.
  - A bullet under the entry above.
```

The CV page builds its “On this page” menu from the `##` headings, makes every `https://` address a link, and has a **Print or save as PDF** button that prints a clean version without the menus. The CV is also searchable from the site’s Search page.

The public CV leaves out grant applications still under review, referees’ contact details, teaching evaluation scores and class sizes, and the names of supervised students.

### Photos and images

Put images in `assets/img/` with lowercase, hyphenated names, and refer to them by path (`assets/img/my-photo.jpg`). Keep them under ~500 KB.

## Previewing locally

From this folder, run:

```bash
python3 -m http.server 8000
```

Then go to http://localhost:8000.

## Hosting

- Repository: `laitzefan/laitzefan.github.io` (public). GitHub Pages serves the `main` branch, root folder (`Settings → Pages`).
- `.nojekyll` tells GitHub to serve the files as they are.
- No cookies, tracking, analytics, or third-party scripts. A Content-Security-Policy tag in each page allows only the site’s own files, plus click-to-load video and audio players on the News and events page (YouTube no-cookie, Vimeo do-not-track, Spotify, SoundCloud, Echo360), which load only after a visitor selects “Play here”.

## Files

```
index.html, biography.html, research.html, project.html, cv.html, resources.html,
news.html, search.html, accessibility.html, 404.html
data/*.js              all content
assets/css/theme.css   the few design choices for this site only (text font, logo)
assets/js/pages.js     which sections go on each page, and the menu
assets/img/            images and favicon
(shared design)        https://github.com/uai-lab/site-template
```

## Copyright

© Lai-Tze Fan. The Fraunces and Inter fonts are licensed separately under the SIL Open Font License (see the shared template). Project images are from Dr. Fan’s earlier website.
