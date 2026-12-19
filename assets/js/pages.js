/* Lai-Tze Fan: page layouts.
   Says which sections appear on each page, and in what order. The text comes from data/; the design
   (styles, header, footer, cards, rows, photo viewer) comes from the shared template at
   https://github.com/uai-lab/site-template. You shouldn't need to edit this file to change text. */
(function () {
  "use strict";

  const D = window.SITE || (window.SITE = {});
  const main = document.getElementById("main");
  if (!main) return;
  if (!window.SiteTemplate) { main.innerHTML = '<p class="wrap">This page could not load its design files. Please refresh, or try again in a few minutes.</p>'; return; }

  const T = window.SiteTemplate(D, {
    name: "Lai-Tze Fan",
    artOutline: true,
    sections: { site: { name: "Lai-Tze Fan" }, biography: {}, researchIntro: "", researchGroups: [], researchSections: {}, researchAreas: [], researchLabs: [], researchAffiliations: [], researchEngagement: {}, projects: [], cv: { text: "" }, resources: {}, news: [], media: [] },
    drafts: ["projects", "news", "media", "resources.tools", "resources.teaching"],
    /* Fields that hold links, ids, and file paths, where "--" stays as typed. */
    rawKeys: /^(id|url|labUrl|href|email|photo|image|headshot|src|group|groups|areas|date|endDate|kind|transcript)$/
  });
  const { S, page, esc, emph, rich, plain, list, paras, parseDate, param, isUpcoming, byDateDesc, link, extLink, linkItem, art, arrow, mail, slug, projects, projectHref, setTitle, head, split, wide, projectCard, newsCard, newsRow, mediaRow, resRow, notFound, photoRow, typeRow, cardRow, figures, start } = T;

  const groups = list(D.researchGroups);
  const groupMap = new Map(groups.map((g) => [g.id, g]));
  /* ---------- the CV: Markdown kept in data/cv.js ---------- */

  /* Inline Markdown: [text](url), bare https:// links (shown by site name), **bold**, and *italics*. */
  const mdInline = (s) => {
    const keep = [];
    const stash = (h) => `\u0000${keep.push(h) - 1}\u0000`;
    const ital = (t) => t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
    let t = esc(s);
    t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (m, a, u) => stash(`<a class="inline-link" href="${u}">${ital(a)}</a>`));
    t = t.replace(/https?:\/\/[^\s<\u0000]*[^\s<\u0000.,;:)]/g, (u) => {
      let host = u.replace(/^https?:\/\/(www\.)?/, "").split("/")[0];
      return stash(`<a class="inline-link cv-url" href="${u}">${host}<span class="visually-hidden"> (link)</span></a>`);
    });
    return ital(t).replace(/\u0000(\d+)\u0000/g, (m, i) => keep[i]);
  };
  /* Block Markdown: ## and ### headings, "- " entries (a leading **date** goes in the left column),
     "  - " sub-entries, and lines straight after an entry that belong to it. */
  /* Trainee names (SITE.cv.trainees) get a dotted underline; names with a Lab profile link to it.
     Only text outside tags and outside existing links is changed, so escaping is unaffected. */
  const traineeMarker = (list) => {
    const all = list(D.cv.trainees).flatMap((t) => list(t.names).map((n) => [esc(n), t.url || ""])).sort((a, b) => b[0].length - a[0].length);
    if (!all.length) return (h) => h;
    const url = new Map(all);
    const re = new RegExp(all.map(([n]) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g");
    const wrap = (n) => url.get(n)
      ? `<a class="trainee" href="${esc(url.get(n))}">${n}<span class="visually-hidden"> (trainee; U&amp;AI Lab profile)</span></a>`
      : `<span class="trainee">${n}<span class="visually-hidden"> (trainee)</span></span>`;
    return (h) => { let inA = 0; return h.split(/(<[^>]+>)/).map((part) => {
      if (part.startsWith("<")) { if (/^<a[\s>]/.test(part)) inA++; else if (part === "</a>") inA--; return part; }
      return inA ? part : part.replace(re, wrap);
    }).join(""); };
  };

  const renderCv = (src) => {
    const toc = [];
    const marked = new Set(list(D.cv.traineeSections));
    const mark = traineeMarker(list);
    let secTitle = "";
    const md = (t, it) => it && it.mark ? mark(mdInline(t)) : mdInline(t);
    let html = "", items = null, inSec = false, secItems = [];
    const COUNT = "\u0000count\u0000";
    const endSec = () => { if (inSec) { html = html.replace(COUNT, `(${secItems.length})`) + "</section>"; } };
    /* An entry ending in {{amount}} (or {{amount | second line}}) shows the amount in a right-hand column. */
    const item = (it) => `<li class="${[it.date ? "" : "undated", it.amt ? "has-amt" : ""].join(" ").trim()}">${it.date ? `<p class="k">${mdInline(it.date)}</p>` : ""}<div><p>${md(it.text, it)}</p>${it.more.map((m) => `<p class="cv-note${m.indent ? " cv-indent" : ""}">${md(m.text || m, it)}</p>`).join("")}${it.subs.length ? `<ul class="cv-sub">${it.subs.map((x) => `<li>${md(x, it)}</li>`).join("")}</ul>` : ""}</div>${it.amt ? `<p class="cv-amt">${it.amt.split("|").map((x, i) => i ? `<span>${mdInline(x.trim())}</span>` : mdInline(x.trim())).join("")}</p>` : ""}</li>`;
    const close = () => { if (items) { html += `<ul class="rows cv-rows${items.some((it) => it.amt) ? " cv-amts" : ""}${items.every((it) => /^\d{4}$/.test(it.date)) ? " cv-years" : ""}">${items.map(item).join("")}</ul>`; secItems.push(...items); items = null; } };
    String(src || "").split("\n").forEach((raw) => {
      const line = raw.replace(/\s+$/, "");
      if (!line.trim()) { close(); return; }
      let m;
      if ((m = line.match(/^##\s+(.*)$/)) && !line.startsWith("###")) {
        close();
        endSec();
        secItems = [];
        /* "## Title {{count}}" shows the number of entries in the section after its title. */
        const counted = /\s*\{\{count\}\}$/.test(m[1]), title = m[1].replace(/\s*\{\{count\}\}$/, "");
        const id = "cv-" + slug(title);
        secTitle = title;
        toc.push([id, title]);
        html += `<section class="cv-sec" aria-labelledby="${id}"><h2 id="${id}">${mdInline(title)}${counted ? ` <span class="cv-count">${COUNT}</span>` : ""}</h2>`;
        inSec = true;
        return;
      }
      if ((m = line.match(/^###\s+(.*)$/))) { close(); html += `<h3 id="cv-${slug(m[1])}">${mdInline(m[1])}</h3>`; return; }
      if ((m = line.match(/^-\s+(.*)$/))) {
        items = items || [];
        const d = m[1].match(/^\*\*([^*]+)\*\*\s*(.*)$/);
        const t = d ? d[2] : m[1], am = t.match(/^(.*?)\s*\{\{(.+)\}\}\s*$/);
        items.push({ date: d ? d[1] : "", text: am ? am[1] : t, amt: am ? am[2] : "", more: [], subs: [], mark: marked.has(secTitle) });
        return;
      }
      if ((m = line.match(/^\s+-\s+(.*)$/)) && items) { items[items.length - 1].subs.push(m[1]); return; }
      /* A line indented under an entry (without a dash) shows as an indented note. */
      if (items && /^\s{2,}\S/.test(line)) { items[items.length - 1].more.push({ text: line.trim(), indent: true }); return; }
      if (items) { items[items.length - 1].more.push(line.trim()); return; }
      /* {{grants}} on its own line counts this section's entries with an amount, and those where the role is PI. */
      if (line.trim() === "{{grants}}") {
        const g = secItems.filter((it) => it.amt), pi = g.filter((it) => /^\*\*PI\*\*/.test(it.text)).length;
        html += `<p class="cv-total">${g.length} grants, including ${pi} as Principal Investigator</p>`;
        return;
      }
      /* A line on its own ending in {{amount}} (such as a funding total) is right-aligned with the amounts above. */
      if ((m = line.trim().match(/^(.*?)\s*\{\{(.+)\}\}$/))) { html += `<p class="cv-total">${mdInline(m[1])} ${mdInline(m[2].trim())}</p>`; return; }
      html += `<p class="cv-para">${mdInline(line.trim())}</p>`;
    });
    close();
    endSec();
    return { html, toc };
  };

  const MEDIA_GROUPS = [["talks", "Talks, panels, and debates"], ["podcasts", "Podcasts and radio"], ["press", "Press coverage and interviews"], ["op-eds", "Op-eds and features"], ["profiles", "Profiles"]];

  /* ---------- pages ---------- */

  /* Outputs are listed newest first. Each one's date is the latest year it mentions
     (for a range such as 2020–2023, its first year), with the month and day when given.
     Outputs with the same date keep their order in the data file. */
  const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  const outputDate = (o) => {
    const t = plain(o);
    const re = /(?:(\d{1,2})\s+)?(?:(January|February|March|April|May|June|July|August|September|October|November|December)\s+)?\b((?:19|20)\d{2})\b(?:\s*[–-]\s*(?:(?:19|20)\d{2}|present)\b)?/gi;
    let best = 0, m;
    while ((m = re.exec(t))) {
      const month = m[2] ? MONTHS.indexOf(m[2].toLowerCase()) + 1 : 0;
      const key = Number(m[3]) * 10000 + month * 100 + (month && m[1] ? Number(m[1]) : 0);
      if (key > best) best = key;
    }
    return best;
  };
  /* An output with no year (such as a "Role:" line) stays right after the output before it;
     one with no year at the top of the list (such as a book in development) stays first. */
  const byNewest = (items) => {
    const groups = [];
    list(items).forEach((o, i) => {
      const d = outputDate(o);
      if (!d && groups.length) groups[groups.length - 1].items.push(o);
      else groups.push({ d: d || Infinity, i, items: [o] });
    });
    return groups.sort((a, b) => b.d - a.d || a.i - b.i).flatMap((g) => g.items);
  };

  const pages = {};

  pages.home = () => {
    setTitle("");
    const upcoming = D.news.filter(isUpcoming).sort((a, b) => parseDate(a.date) - parseDate(b.date));
    const latest = D.news.filter((n) => !isUpcoming(n)).sort(byDateDesc).slice(0, 3);
    return `
    <section class="wrap hero" aria-labelledby="intro-title">
      <div class="hero-text">
        <h1 id="intro-title" class="hero-role"><span class="visually-hidden">${esc(S.name)}, </span>${rich(S.role || S.name)}</h1>
        ${list(S.summary).map((t) => `<p class="hero-summary">${rich(t)}</p>`).join("")}
      </div>
      ${S.headshot ? `<figure class="hero-photo"><img src="${esc(S.headshot)}" alt="${esc(S.headshotAlt || "Portrait of " + S.name)}">${S.photoCredit ? `<figcaption>${esc(S.photoCredit)}</figcaption>` : ""}</figure>` : ""}
    </section>
    ${upcoming.length ? `<section class="wrap sec" aria-labelledby="s-events">
      <h2 class="sec-title" id="s-events">Upcoming events</h2>
      <ul class="grid g3 home-grid">${upcoming.slice(0, 3).map((n) => newsCard(n, false, true)).join("")}</ul>
      ${arrow("news.html#upcoming", "All events")}
    </section>` : ""}
    ${S.labUrl ? `<section class="wrap sec" aria-labelledby="s-lab"><div class="promo">
      <div>
        <h2 class="sec-title" id="s-lab">The U&amp;AI Lab</h2>
        <p>${rich(S.labBlurb || "")}</p>
        <a class="arrow" href="${esc(S.labUrl)}"><span aria-hidden="true">➝</span> Visit the U&amp;AI Lab</a>
      </div>
      <div class="img${S.labImage ? " photo" : ""}">${S.labImage ? `<img src="${esc(S.labImage)}" alt="${esc(plain(S.labImageAlt || ""))}" loading="lazy">` : art("uai-lab-promo")}</div>
    </div></section>` : ""}
    ${latest.length ? `<section class="wrap sec" aria-labelledby="s-news">
      <h2 class="sec-title" id="s-news">News</h2>
      <ul class="grid g3 home-grid">${latest.map((n) => newsCard(n, true)).join("")}</ul>
      ${arrow("news.html", "All news and events")}
    </section>` : ""}`;
  };

  pages.biography = () => {
    setTitle("Biography");
    const B = D.biography;
    const T = B.teaching || {};
    /* Pronunciation: plays the site’s own recording in place (like the U&AI Lab site); falls back to a link. */
    const P = B.pronunciation || {};
    const speaker = `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>`;
    const pron = P.audio
      ? `<button type="button" class="pron-pill" data-audio="${esc(P.audio)}">${speaker}Pronunciation<span class="visually-hidden">: play how to say ${esc(S.name)}</span></button>`
      : P.url ? `<a class="pron-pill" href="${esc(P.url)}" target="_blank" rel="noopener">${speaker}Pronunciation<span class="visually-hidden"> of ${esc(S.name)} (opens in a new tab)</span></a>` : "";
    const contact = S.email ? `<p class="bio-contact">${esc(S.mediaNote || "For inquiries, email")} ${mail}.</p>` : "";
    return head("Biography") +
      `<section class="wrap"><div class="split">
        <div>
          ${(B.portrait || {}).src || S.headshot ? `<div class="portrait"><img src="${esc((B.portrait || {}).src || S.headshot)}" alt="${esc((B.portrait || {}).alt || S.headshotAlt || "Portrait of " + S.name)}"></div>` : ""}
          ${pron ? `<p class="pronounce">${pron}${P.text ? ` <span class="pron-say">${esc(P.text)}</span>` : ""}</p>` : ""}
          ${contact}
        </div>
        <div><h2 class="visually-hidden">About ${esc(S.name)}</h2><div class="prose">${paras(B.bio)}</div>
          ${list(B.appointments).length ? `<div class="appt-below"><h2 class="appt-head">Appointments</h2><ul class="appt-list">${B.appointments.map((a) => `<li>${rich(a.title)}${a.place ? `<span class="appt-place">${rich(a.place)}</span>` : ""}</li>`).join("")}</ul></div>` : ""}</div>
      </div></section>` +
      (list(T.statement).length || list(T.courses).length ? split("teaching", "Teaching and training", `<div class="prose">${paras(T.statement)}</div>
        ${list(T.courses).length ? `<h3>${esc(T.coursesTitle || "Recent courses")}</h3><ul class="plain-list">${T.courses.map((c) => `<li><p>${rich(c.title)}</p>${c.detail ? `<p class="sub">${rich(c.detail)}</p>` : ""}</li>`).join("")}</ul>` : ""}
        <p class="more-link">${arrow("cv.html#cv-courses-taught", "All courses taught (CV)")}</p>`) : "") +
      wide("bios", "Speaker and media kit", `<p class="res-note">${rich(B.biosNote || "")}</p>
        ${B.biosPdf ? `<p class="bio-downloads"><a class="pill" href="${esc(B.biosPdf)}" target="_blank" rel="noopener">Speaker bios: 50, 100, 250, and 500 words (PDF)<span class="visually-hidden">, opens in a new tab</span></a></p>` : ""}
        ${list(B.photos).length ? `<h3 class="visually-hidden">Photos</h3><ul class="photo-pack">${B.photos.map((ph, i) => `<li><img src="${esc(ph.src)}" alt="${esc(ph.alt)}" loading="lazy"><a class="pill" href="${esc(ph.src)}" download><span>Download (JPEG)</span><span class="visually-hidden">: ${esc(ph.alt)}</span></a></li>`).join("")}</ul>` : ""}`);
  };

  /* Within a row: projects with a lower rowOrder come first (books, then journal issues, then the dissertation); then newest first. */
  const byStart = (a, b) => Number((String(b.years || "").match(/\d{4}/) || [0])[0]) - Number((String(a.years || "").match(/\d{4}/) || [0])[0]);

  pages.research = () => {
    setTitle("Research");
    const T = D.researchSections || {};
    const areas = list(D.researchAreas);
    const eng = D.researchEngagement || {};
    const areaMap = new Map(areas.map((a) => [a.id, a]));
    /* The shortcut buttons at the top use each section’s red label (eyebrow), or its heading if it has none. */
    const title = (key, fallback) => (T[key] && (T[key].eyebrow || T[key].title)) || fallback;
    /* A section with a small red label (eyebrow) above its heading. */
    const sec = (id, key, fallback, body, cls) => {
      const t = T[key] || {};
      return `<section class="wrap wide-sec res-sec${cls ? " " + cls : ""}" aria-labelledby="${id}">${t.eyebrow ? `<p class="eyebrow">${esc(t.eyebrow)}</p>` : ""}<h2 id="${id}"${t.hideTitle ? ' class="visually-hidden"' : ""}>${esc(t.title || fallback)}</h2>${t.intro ? `<p class="res-note">${rich(t.intro)}</p>` : ""}${body}</section>`;
    };
    const parts = [];
    if (D.projects.length) {
      /* Cards grouped by type (researchGroups), newest first within each group. */
      /* Groups with a "page" (Leadership, Collaborations) appear on the Networks page instead. */
      const typed = groups.filter((g) => !g.page).map((g) => [g, D.projects.filter((p) => p.group === g.id).sort((a, b) => (Number(a.rowOrder) || 0) - (Number(b.rowOrder) || 0) || byStart(a, b))]).filter(([, ps]) => ps.length);
      const other = D.projects.filter((p) => !groupMap.has(p.group));
      if (other.length) typed.push([{ id: "more", title: "More projects" }, other]);
      parts.push(["projects", title("projects", "Projects"), sec("projects", "projects", "Projects",
        `${figures(list((T.projects || {}).figures))}
        ${typed.map(([g, ps]) => typeRow(g, ps, "type-" + g.id)).join("")}`)]);
    }
    if (list(eng.columns).length || list(eng.figures).length) parts.push(["engagement", title("engagement", "Policy, partners, and the public"), sec("engagement", "engagement", "Policy, partners, and the public",
      `${figures(list(eng.figures))}
      ${list(eng.photos).length ? photoRow("impact-photos", "Photos", eng.photos) : ""}
      <div class="eng-grid">${list(eng.columns).map((c) => `<div><h3>${esc(c.title)}</h3><ul class="eng-list">${list(c.items).map((i) => `<li>${rich(i)}</li>`).join("")}</ul></div>`).join("")}</div>
      ${list(eng.links).length ? `<p class="eng-links">${eng.links.map((l) => `<a class="pill" href="${esc(l.href)}">${esc(l.text)}</a>`).join("")}</p>` : ""}`)]);
    return head("Research", D.researchIntro) +
      parts.map((x) => x[2]).join("") +
      `<section class="wrap wide-sec res-sec res-cv"><p>For a complete record of publications, grants, talks, and service, see the <a class="inline-link" href="cv.html">CV</a>.</p></section>`;
  };

  pages.networks = () => {
    setTitle("Networks");
    const T = D.networksSections || {};
    const labs = list(D.researchLabs), affs = list(D.researchAffiliations);
    const sec = (id, fallback, body) => {
      const t = T[id] || {};
      return `<section class="wrap wide-sec res-sec" aria-labelledby="${id}">${t.eyebrow ? `<p class="eyebrow">${esc(t.eyebrow)}</p>` : ""}<h2 id="${id}">${esc(t.title || fallback)}</h2>${t.intro ? `<p class="res-note">${rich(t.intro)}</p>` : ""}${body}</section>`;
    };
    /* A link to a page on this site, or else to an outside website. */
    const to = (x, html, label) => x.page ? `<a href="${esc(x.page)}">${html}</a>` : x.url ? extLink(x.url, html, label) : html;
    const parts = [];
    if (labs.length) parts.push(["leadership", (T.leadership || {}).title || "Leadership", sec("leadership", "Leadership",
      `<ul class="lead-list">${labs.map((l) => `<li>
        <h3>${to(l, emph(l.title), l.title)}</h3>
        ${l.role ? `<p class="area-label">${esc(l.role)}</p>` : ""}
        ${l.short ? `<p>${rich(l.short)}</p>` : ""}
        ${list(l.text).length ? `<details class="more-details"><summary>Read more<span class="visually-hidden"> about ${emph(l.title)}</span></summary>${paras(l.text)}</details>` : ""}
      </li>`).join("")}</ul>`)]);
    const collab = groupMap.get("collaborations");
    const collabs = D.projects.filter((p) => p.group === "collaborations").sort(byStart);
    if (collabs.length) parts.push(["collaborations", (T.collaborations || {}).title || "Collaborations", sec("collaborations", "Collaborations",
      `${collab && collab.description ? `<p class="res-note">${rich(collab.description)}</p>` : ""}<ul class="project-grid collab-grid">${collabs.map((p) => projectCard(p, true)).join("")}</ul>`)]);
    if (affs.length) parts.push(["affiliations", (T.affiliations || {}).title || "Affiliations", sec("affiliations", "Affiliations",
      `<ul class="aff-list">${affs.map((a) => `<li>${rich(a.role)}${a.place ? `<span class="appt-place">${list(a.links).length ? a.links.map((l) => extLink(l.url, emph(l.label), plain(l.label))).join(" and ") : to(a, rich(a.place), a.place)}</span>` : ""}</li>`).join("")}</ul>`)]);
    return head("Networks", D.networksIntro) +
      (parts.length > 1 ? `<nav class="wrap jump" aria-label="Networks sections"><ul class="chips">${parts.map(([id, t]) => `<li><a class="chip" href="#${id}">${esc(t)}</a></li>`).join("")}</ul></nav>` : "") +
      parts.map((x) => x[2]).join("");
  };

  pages.project = () => {
    const p = projects.get(param("id"));
    if (!p) return notFound("Project");
    setTitle(plain(p.title));
    const g = groupMap.get(p.group);
    const facts = [
      ["Type", esc(p.type)],
      ["Years", esc(p.years)],
      ["Section", g ? `<a class="inline-link" href="${g.page ? `${esc(g.page)}.html#${esc(g.id)}` : `research.html#type-${esc(g.id)}`}">${esc(g.title)}</a>` : ""],
      ["Research area", list(p.areas).map((id) => list(D.researchAreas).find((a) => a.id === id)).filter(Boolean).map((a) => emph(a.title)).join("<br>")],
      ["Collaboration", p.ledBy ? `Led by ${rich(p.ledBy)}` : ""],
      ["Dr. Fan’s role", rich(p.role)],
      ["With", rich(p.collaborators)],
      ["Keywords", list(p.keywords).length ? `<ul class="chips">${p.keywords.map((k) => `<li class="chip">${esc(k)}</li>`).join("")}</ul>` : ""],
      ["Links", list(p.links).map((l) => extLink(l.url, esc(l.label), p.title)).join("<br>")]
    ].filter(([, v]) => v);
    return `<article>
      ${head(p.title, "", (g && g.page === "networks" ? `<a class="back" href="networks.html"><span aria-hidden="true">←</span> Networks</a>` : `<a class="back" href="research.html#projects"><span aria-hidden="true">←</span> All research</a>`), p.years ? `<p class="when">${esc(p.years)}</p>` : "")}
      ${p.image ? `<div class="wrap" style="margin-bottom:clamp(2rem,4vw,3rem)"><div class="project-img"><button type="button" class="photo-open" data-credit="${esc(p.imageCredit || "")}"><img src="${esc(p.image)}" alt="${esc(plain(p.imageAlt || ""))}"><span class="visually-hidden"> (enlarge)</span></button></div></div>` : ""}
      <section class="wrap"><div class="split">
        <h2 class="visually-hidden">About this project</h2>
        <dl class="facts">${facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
        <div class="prose">${list(p.description).length ? paras(p.description) : `<p>${rich(p.summary)}</p>`}</div>
      </div></section>
      ${list(p.outputs).length ? wide("outputs", "Selected outputs", `<ul class="plain-list arrow-list">${byNewest(p.outputs).map((o) => `<li><p>${rich(o)}</p></li>`).join("")}</ul>`, true) : ""}
      ${list(p.gallery).length ? `<section class="wrap wide-sec">${photoRow("photos", "Photos", p.gallery)}</section>` : ""}
    </article>`;
  };

  pages.cv = () => {
    setTitle("CV");
    const C = D.cv;
    const { html, toc } = renderCv(C.text);
    return head("Curriculum vitae", C.lede, "", (C.updated ? `<p class="when">Updated <time datetime="${esc(String(C.updated).slice(0, 7))}">${esc(parseDate(C.updated).toLocaleDateString("en-CA", { month: "long", year: "numeric" }))}</time></p>` : "")) +
      `<div class="wrap cv-tools"><button type="button" class="pill" id="print-cv">Print or save as PDF</button></div>
      <div class="wrap cv-layout">
        ${toc.length ? `<nav class="cv-toc" aria-labelledby="cv-toc-title"><h2 id="cv-toc-title">On this page</h2><ol>${(list(C.toc).length ? list(C.toc).map((g) => ["cv-" + slug(g.to || ""), g.label]).filter(([id]) => toc.some(([t]) => t === id)) : toc).map(([id, t]) => `<li><a href="#${id}">${mdInline(t)}</a></li>`).join("")}</ol>${list(C.traineeNote).length ? `<div class="cv-key">${list(C.traineeNote).map((n) => `<p>${mdInline(n).replace(/\[\[(.+?)\]\]/g, '<span class="trainee">$1</span>')}</p>`).join("")}</div>` : ""}</nav>` : ""}
        <div class="cv-body">${html || `<p class="empty">The CV is coming soon.</p>`}</div>
      </div>`;
  };

  pages.news = () => {
    setTitle("News and events");
    const up = D.news.filter(isUpcoming).sort((a, b) => parseDate(a.date) - parseDate(b.date));
    const past = D.news.filter((n) => !isUpcoming(n)).sort(byDateDesc);
    const media = D.media;
    const mg = MEDIA_GROUPS.filter(([k]) => media.some((r) => r.group === k));
    return head("News and events", "Talks, publications, awards, and media.") +
      (media.length || past.length ? `<nav class="wrap jump" aria-label="News sections"><ul class="chips"><li><a class="chip" href="#upcoming">Upcoming events</a></li>${past.length ? `<li><a class="chip" href="#news">News</a></li>` : ""}${media.length ? `<li><a class="chip" href="#media">Media</a></li>` : ""}</ul></nav>` : "") +
      wide("upcoming", "Upcoming events", up.length ? cardRow("Upcoming events", up.map((n) => newsCard(n))) : `<p class="empty">No events are scheduled right now.</p>`) +
      (past.length ? wide("news", "News and past events", `<ul class="rows">${past.map(newsRow).join("")}</ul>`) : "") +
      (media.length ? wide("media", "Media", `<p class="res-note">Recordings, interviews, and press coverage. Links marked <span aria-hidden="true">↗︎</span><span class="visually-hidden">with an arrow</span> open the original site in a new tab.</p>` +
        mg.map(([k, t]) => `<h3 class="res-group" id="media-${k}">${esc(t)}</h3><ul class="rows">${media.filter((r) => r.group === k).map(mediaRow).join("")}</ul>`).join("") +
        (media.some((r) => !MEDIA_GROUPS.some(([k]) => k === r.group)) ? `<h3 class="res-group">More</h3><ul class="rows">${media.filter((r) => !MEDIA_GROUPS.some(([k]) => k === r.group)).map(mediaRow).join("")}</ul>` : "")) : "");
  };

  pages.resources = () => {
    setTitle("Resources");
    const R = D.resources;
    return head("Resources", R.intro) +
      (list(R.tools).length ? wide("tools", "Tools and methods", `<ul class="rows">${R.tools.map(resRow).join("")}</ul>`) : "") +
      (list(R.teaching).length ? wide("teaching", "Teaching materials", `<ul class="rows">${R.teaching.map(resRow).join("")}</ul>`) : "") +
      (list(R.writing).length ? wide("writing", "Guides and bibliographies", `<ul class="rows">${R.writing.map(resRow).join("")}</ul>`) : "");
  };

  pages.accessibility = () => {
    setTitle("Accessibility");
    return head("Accessibility", "This website is meant to be usable by everyone.") +
      split("standard", "Approach", `<div class="prose"><p>This site aims to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA. It works with keyboards and screen readers, respects your device’s reduced-motion setting, and keeps text readable when you zoom to 200 percent or more.</p><p>If your device or browser is set to dark mode, the site switches to light text on a dark background automatically, with the same level AA colour contrast.</p><p>This site does not use cookies, tracking, or analytics. Some recordings on the News and events page can play on the page, using players from YouTube, Vimeo, Spotify, SoundCloud, or Echo360. These players load only after you select “Play here”, and those services may then set their own cookies.</p></div>`) +
      split("report", "Report a problem", `<p class="prose">If something on this site is hard to use, or you need content in another format, ${S.email ? `email ${mail} and name the page and the problem.` : "please get in touch."}</p>`);
  };

  /* ---------- search ---------- */

  const searchEntries = () => {
    /* CV entries are searchable one by one, and link to their section of the CV. */
    const cvHits = [];
    let sec = ["", "CV"];
    String(D.cv.text || "").split("\n").forEach((l) => {
      const h = l.match(/^##\s+(.*)$/);
      if (h && !l.startsWith("###")) { sec = ["cv-" + slug(h[1]), h[1]]; return; }
      const it = l.match(/^-\s+(.*)$/);
      if (it) { const t = it[1].replace(/\*\*/g, ""); cvHits.push({ group: "CV", title: plain(sec[1]), url: `cv.html#${sec[0]}`, text: plain(t).slice(0, 220) + (t.length > 220 ? "…" : ""), hay: [t, sec[1]] }); }
    });
    return [].concat(
      D.projects.map((p) => ({ group: "Research", title: plain(p.title), url: projectHref(p), text: plain(p.summary), hay: [p.title, p.summary, p.type, p.collaborators, p.ledBy, p.role, p.ledBy ? "collaboration collaborations" : "", list(p.description).join(" "), list(p.keywords).join(" "), list(p.outputs).join(" ")] })),
      list(D.researchAreas).map((a) => ({ group: "Research", title: plain(a.title), url: "research.html#projects", text: plain(a.subtitle || a.text), hay: [a.title, a.subtitle, a.text, a.projects] })),
      list(D.researchLabs).map((l) => ({ group: "Networks", title: plain(l.title), url: l.page || "networks.html#leadership", text: plain(l.role), hay: [l.title, l.role, list(l.text).join(" ")] })),
      D.projects.some((p) => p.ledBy) ? [{ group: "Networks", title: "Collaborations", url: "networks.html#collaborations", text: "Projects led by another Principal Investigator", hay: ["collaborations collaboration", D.projects.filter((p) => p.ledBy).map((p) => [p.title, p.ledBy].join(" ")).join(" ")] }] : [],
      [{ group: "Networks", title: "Affiliations", url: "networks.html#affiliations", text: "Appointments and memberships at other labs, centres, and organizations", hay: [list(D.researchAffiliations).map((a) => `${a.role} ${a.place}`).join(" ")] }],
      [{ group: "Research", title: "Policy, partners, and the public", url: "research.html#engagement", text: "Knowledge mobilization and impact", hay: [list((D.researchEngagement || {}).columns).map((c) => list(c.items).join(" ")).join(" ")] }],
      D.news.map((n) => ({ group: "News and events", title: plain(n.title), url: n.url || "news.html", text: plain(n.body), hay: [n.title, plain(n.body), n.location] })),
      D.media.map((r) => ({ group: "Media", title: plain(r.title), url: r.url || "news.html#media", text: plain(r.venue), hay: [r.title, r.venue, r.type] })),
      [].concat(list(D.resources.tools), list(D.resources.teaching), list(D.resources.writing)).map((r) => ({ group: "Resources", title: plain(r.title), url: r.url || "resources.html", text: plain(r.description), hay: [r.title, r.description, r.type] })),
      [{ group: "Biography", title: "Biography", url: "biography.html", text: plain(list(D.biography.bio)[0] || ""), hay: [list(D.biography.bio).join(" "), list(D.biography.appointments).map((a) => `${a.title || ""} ${a.place || ""}`).join(" "), list(D.biography.interests).join(" ")] }],
      cvHits
    );
  };

  /* ---------- menu and footer ---------- */

  /* The main menu, in order. The last item goes to the Lab’s own website. */
  const NAV = [["biography.html", "Biography", "biography"], ["research.html", "Research", "research"], ["cv.html", "CV", "cv"], ["networks.html", "Networks", "networks"], ["resources.html", "Resources", "resources"], ["news.html", "News and events", "news"]];
  const labLink = S.labUrl ? `<a href="${esc(S.labUrl)}">U&amp;AI Lab<span aria-hidden="true"> ↗︎</span></a>` : "";

  const elsewhere = list(S.links).filter((l) => l && l.url);

  start({
    pages,
    nav: NAV,
    navParent: { project: "research" },
    navExtra: labLink,
    search: { label: "Search research, the CV, news, media, and resources", entries: searchEntries },
    footer: {
      brand: (logo) => `
        <p class="big ft-logo">${logo}</p>
        ${S.role ? `<p style="margin-top:0.75rem">${rich(S.role)}</p>` : ""}
        ${S.email ? `<p style="margin-top:0.75rem"><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>` : ""}`,
      explore: [...NAV.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`), labLink ? `<li>${labLink}</li>` : "", `<li><a href="biography.html#bios">Speaker and media kit</a></li>`],
      columns: [elsewhere.length ? `<nav aria-labelledby="ft-links"><h2 id="ft-links">Elsewhere</h2><ul class="arrow-list">${elsewhere.map(linkItem).join("")}</ul></nav>` : ""]
    },
    after: { cv: () => { const b = document.getElementById("print-cv"); if (b) b.addEventListener("click", () => window.print()); } }
  });
})();
