/* Lai-Tze Fan: site script.
   Builds the header, footer, and every page from the content files in data/
   (home.js, biography.js, research.js, cv.js, resources.js, news.js).
   You shouldn't need to edit this file to change content. */
(function () {
  "use strict";

  const D = window.SITE || (window.SITE = {});
  const main = document.getElementById("main");
  if (!main) return;

  /* If a content file is missing or has a typo, show that section as empty instead of breaking every page. */
  const missing = [];
  const need = (key, empty) => { if (D[key] == null) { D[key] = empty; missing.push(key); } };
  need("site", { name: "Lai-Tze Fan" });
  need("biography", {});
  need("researchIntro", "");
  need("researchGroups", []);
  need("researchSections", {});
  need("researchAreas", []);
  need("researchLabs", []);
  need("researchAffiliations", []);
  need("researchEngagement", {});
  need("projects", []);
  need("cv", { text: "" });
  need("resources", {});
  need("news", []);
  need("media", []);
  if (missing.length) console.error("Site: content missing for " + missing.join(", ") + ". Check the matching file in data/ for a typo.");
  /* Drafts: anything marked hidden: true stays in the data files but appears nowhere on the site. */
  let drafts = 0;
  const keep = (x) => !(x && x.hidden && ++drafts);
  D.projects = (Array.isArray(D.projects) ? D.projects : []).filter(keep);
  D.news = (Array.isArray(D.news) ? D.news : []).filter(keep);
  D.media = (Array.isArray(D.media) ? D.media : []).filter(keep);
  ["tools", "teaching"].forEach((k) => { if (Array.isArray(D.resources[k])) D.resources[k] = D.resources[k].filter(keep); });
  if (drafts) console.info(`Site: ${drafts} hidden item(s) in the data files are not shown. Search the data files for "hidden: true" to find them.`);

  /* Contributors type an em dash as "--". Show it as "—" in all text, but leave links, ids, and file paths alone. */
  const RAW_KEYS = /^(id|url|labUrl|href|email|photo|image|headshot|src|group|groups|areas|date|endDate|kind|transcript)$/;
  const dashes = (v, key) => {
    if (typeof v === "string") return RAW_KEYS.test(key) ? v : v.replace(/(^|[^-])--(?!-)/g, "$1—");
    if (Array.isArray(v)) return v.map((x) => dashes(x, key));
    if (v && typeof v === "object") { for (const k of Object.keys(v)) v[k] = dashes(v[k], k); }
    return v;
  };
  for (const k of Object.keys(D)) D[k] = dashes(D[k], k);
  const S = D.site;
  S.name = S.name || "Lai-Tze Fan";
  const page = document.body.dataset.page || "home";

  /* ---------- helpers ---------- */

  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const emph = (v) => esc(v).replace(/\*([^*]+)\*/g, "<em>$1</em>");
  /* Text can include links written as [text](https://...) and *italics* (MLA titles). */
  const LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|[a-z0-9-]+\.html(?:[?#][^)\s]*)?|assets\/docs\/[a-z0-9-]+\.pdf)\)/g;
  const ITAL = /\*([^*]+)\*/g;
  const rich = (v) => esc(v).replace(LINK, (m, t, u) => (/\.pdf$/.test(u) ? `<a class="inline-link" href="${u}" target="_blank" rel="noopener">${t}<span class="visually-hidden"> (PDF, opens in a new tab)</span></a>` : `<a class="inline-link" href="${u}">${t}</a>`)).replace(ITAL, "<em>$1</em>");
  const plain = (v) => String(v == null ? "" : v).replace(LINK, "$1").replace(ITAL, "$1");
  const unlink = (v) => String(v == null ? "" : v).replace(LINK, "$1");
  const list = (v) => (Array.isArray(v) ? v.filter((x) => x !== "" && x != null) : v ? [v] : []);
  const paras = (v) => list(v).map((t) => `<p>${rich(t)}</p>`).join("");
  const param = (k) => new URLSearchParams(location.search).get(k);
  const parseDate = (s) => { const [y, m, d] = String(s).split("-").map(Number); return new Date(y, (m || 1) - 1, d || 1); };
  const fmtDate = (s) => {
    if (!s) return "";
    const n = String(s).split("-").length;
    const opts = n === 1 ? { year: "numeric" } : n === 2 ? { year: "numeric", month: "long" } : { year: "numeric", month: "long", day: "numeric" };
    return parseDate(s).toLocaleDateString("en-CA", opts);
  };
  const timeTag = (s) => (s ? `<time datetime="${esc(s)}">${fmtDate(s)}</time>` : "");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const lastDay = (n) => {
    const s = String(n.endDate || n.date), parts = s.split("-").length;
    if (parts === 3) return parseDate(s);
    if (parts === 2) { const d = parseDate(s); return new Date(d.getFullYear(), d.getMonth() + 1, 0); }
    return null;
  };
  const isUpcoming = (n) => n.kind === "event" && lastDay(n) !== null && lastDay(n) >= today;
  const dateRange = (n) => {
    if (!n.endDate || String(n.date).split("-").length !== 3) return timeTag(n.date);
    const a = parseDate(n.date), b = parseDate(n.endDate), M = (d) => d.toLocaleDateString("en-CA", { month: "long" });
    const text = a.getFullYear() !== b.getFullYear() ? `${fmtDate(n.date)} – ${fmtDate(n.endDate)}`
      : a.getMonth() !== b.getMonth() ? `${M(a)} ${a.getDate()} – ${M(b)} ${b.getDate()}, ${b.getFullYear()}`
      : `${M(a)} ${a.getDate()}–${b.getDate()}, ${b.getFullYear()}`;
    return `<time datetime="${esc(n.date)}">${esc(text)}</time>`;
  };
  const byDateDesc = (a, b) => String(b.date).localeCompare(String(a.date));
  const link = (url, text) => (url ? `<a class="inline-link" href="${esc(url)}">${text}</a>` : text);
  const PAL = ["#ff4f2e", "#1e9e5a", "#ff9ed2", "#2a44ff", "#000000", "#f2f2f2", "#ffd400"];
  const art = (seed) => (window.makeArt ? window.makeArt(seed, PAL) : "");
  const visual = (src, seed, alt) => (src ? `<img src="${esc(src)}" alt="${esc(alt || "")}" loading="lazy">` : art(seed));
  const arrow = (href, text) => `<a class="arrow" href="${href}"><span aria-hidden="true">➝</span> ${esc(text)}</a>`;
  const mail = S.email ? `<a class="inline-link" href="mailto:${esc(S.email)}">${esc(S.email)}</a>` : "";
  const slug = (t) => String(t).toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  /* Click-to-load players: turns a recording's url into an embeddable player address, or null if the site has none.
     The players load only when a visitor clicks “Play here”. Each host must also be listed in frame-src in every .html file. */
  const playerFor = (url) => {
    const u = String(url || ""); let m;
    if ((m = u.match(/youtube\.com\/watch\?v=([\w-]{6,})/) || u.match(/youtu\.be\/([\w-]{6,})/))) return { src: `https://www.youtube-nocookie.com/embed/${m[1]}`, host: "YouTube", h: "video" };
    if ((m = u.match(/vimeo\.com\/(\d+)/))) return { src: `https://player.vimeo.com/video/${m[1]}?dnt=1`, host: "Vimeo", h: "video" };
    if ((m = u.match(/open\.spotify\.com\/episode\/(\w+)/))) return { src: `https://open.spotify.com/embed/episode/${m[1]}`, host: "Spotify", h: "audio" };
    if ((m = u.match(/creators\.spotify\.com\/pod\/profile\/([\w-]+)\/episodes\/([\w-]+)/))) return { src: `https://creators.spotify.com/pod/profile/${m[1]}/embed/episodes/${m[2]}`, host: "Spotify", h: "audio" };
    if (/^https:\/\/soundcloud\.com\//.test(u)) return { src: `https://w.soundcloud.com/player/?url=${encodeURIComponent(u)}&visual=false`, host: "SoundCloud", h: "audio" };
    if ((m = u.match(/^https:\/\/echo360\.ca\/media\/([\w-]+)\/public/))) return { src: `https://echo360.ca/media/${m[1]}/public`, host: "Echo360", h: "video" };
    return null;
  };
  const playerHtml = (url, title) => { const pl = playerFor(url); return pl ? `<div class="player player-${pl.h}" data-src="${esc(pl.src)}" data-title="${esc(plain(title))}"><button type="button" class="play-btn"><span aria-hidden="true">▶</span> Play here<span class="visually-hidden">: ${esc(plain(title))}</span></button><p class="player-note">Loads the ${esc(pl.host)} player, which may set cookies.</p></div>` : ""; };
  /* A link to an outside site: opens in a new tab, followed by a ↗ that is not part of the link. */
  const extLink = (url, label, title) => `<a class="inline-link" href="${esc(url)}" target="_blank" rel="noopener">${label}<span class="visually-hidden">: ${esc(plain(title))} (opens in a new tab)</span></a><span class="ext-mark" aria-hidden="true"> ↗︎</span>`;

  const projects = new Map(D.projects.map((p) => [p.id, p]));
  const groups = list(D.researchGroups);
  const groupMap = new Map(groups.map((g) => [g.id, g]));
  const projectHref = (p) => `project.html?id=${encodeURIComponent(p.id)}`;
  const NEWS_KINDS = { event: "Event", news: "News", award: "Award", grant: "Grant", publication: "Publication" };

  const setTitle = (t) => { document.title = t ? `${plain(t)} | ${S.name}` : `${S.name}${S.role ? " | " + plain(S.role) : ""}`; };

  /* ---------- building blocks ---------- */

  const head = (title, lede, extra, after) => `
    <header class="wrap page-head">${extra || ""}
      <h1>${esc(title)}</h1>${after || ""}${lede ? `<p class="lede">${rich(lede)}</p>` : ""}
    </header>`;
  const split = (id, title, body) => `<section class="wrap"><div class="split"><h2 id="${id}">${esc(title)}</h2><div>${body}</div></div></section>`;
  const wide = (id, title, body, small) => `<section class="wrap wide-sec" aria-labelledby="${id}"><h2 id="${id}"${small ? ' class="small"' : ""}>${esc(title)}</h2>${body}</section>`;

  /* brief: the home page leaves out the project summary. */
  const projectCard = (p, brief) => `
    <li class="card"><a href="${projectHref(p)}">
      <div class="img">${visual(p.image, p.id)}${p.type ? `<span class="tag">${esc(p.type)}</span>` : ""}</div>
      ${p.years ? `<p class="when">${esc(p.years)}</p>` : ""}
      <h3 class="t">${emph(p.title)}</h3>
      ${p.summary && brief !== true ? `<p class="sub">${esc(unlink(p.summary))}</p>` : ""}
    </a></li>`;

  /* noLink: no fallback link to the News page (used for Upcoming events on the home page). */
  const newsCard = (n, brief, noLink) => {
    const href = n.url || (page === "news" || noLink ? "" : "news.html");
    return `
    <li class="card">${href ? `<a href="${esc(href)}">` : "<div>"}
      <div class="img">${visual(n.image, plain(n.title), n.imageAlt)}</div>
      <p class="when">${dateRange(n)}${n.time ? `, ${esc(n.time)}` : ""}</p>
      <h3 class="t">${emph(n.title)}</h3>
      ${n.location ? `<p class="sub">${esc(n.location)}</p>` : ""}
      ${n.body && brief !== true ? `<p class="desc">${esc(unlink(n.body))}</p>` : ""}
    ${href ? "</a>" : "</div>"}</li>`;
  };

  const newsRow = (n) => {
    const p = projects.get(n.project);
    return `<li>
      <p class="k">${dateRange(n)}</p>
      <div>
        <p class="sub">${esc(NEWS_KINDS[n.kind] || "")}${n.time ? `, ${esc(n.time)}` : ""}${n.location ? `, ${esc(n.location)}` : ""}</p>
        <h3 class="t">${n.url ? `<a href="${esc(n.url)}">${emph(n.title)}</a>` : emph(n.title)}</h3>
        ${n.body ? `<p>${rich(n.body)}</p>` : ""}
        ${p ? `<p class="sub">Project: <a class="inline-link" href="${projectHref(p)}">${emph(p.title)}</a></p>` : ""}
      </div>
    </li>`;
  };

  /* A media row, styled like the lab site’s “Talks and interviews”. */
  const mediaRow = (r) => `<li><p class="k">${esc(r.type)}${r.year ? `<br>${esc(r.year)}` : ""}</p><div><h4 class="t">${emph(r.title)}</h4>
      ${r.venue ? `<p class="prose">${rich(r.venue)}</p>` : ""}
      ${playerHtml(r.url, r.title)}
      <p class="sub">${r.url ? extLink(r.url, r.kind === "audio" ? "Listen" : r.kind === "video" ? "Watch" : "Read", r.title) : ""}${r.transcript ? ` &nbsp; ${extLink(r.transcript, "Read the transcript", r.title)}` : ""}${list(r.more).map((m) => ` &nbsp; ${extLink(m.url, esc(m.label), r.title)}`).join("")}</p></div></li>`;
  const MEDIA_GROUPS = [["talks", "Talks, panels, and debates"], ["podcasts", "Podcasts and radio"], ["press", "Press coverage and interviews"], ["op-eds", "Op-eds and features"], ["profiles", "Profiles"]];

  const notFound = (what) => {
    setTitle("Not found");
    return head(`${what} not found`, "The link may be out of date, or the page may have moved.") +
      split("next", "Try instead", `<p class="prose"><a class="inline-link" href="index.html">Go to the home page</a> or <a class="inline-link" href="search.html">search the site</a>.</p>`);
  };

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

  /* One group of project cards as a row that scrolls sideways, with arrow buttons for mouse users. */
  /* A sideways-scrolling strip of photos, with the same arrow buttons as the project rows. */
  const photoRow = (id, title, photos) => `<div class="type-group photo-group" id="${esc(id)}"><div class="type-top"><h2 class="small type-head" id="${esc(id)}-h">${esc(title)}</h2><div class="row-btns" hidden><button type="button" class="row-btn" data-dir="-1"><span aria-hidden="true">←</span><span class="visually-hidden">Scroll photos back</span></button><button type="button" class="row-btn" data-dir="1"><span aria-hidden="true">→</span><span class="visually-hidden">Scroll photos forward</span></button></div></div><ul class="photo-strip" aria-labelledby="${esc(id)}-h">${photos.map((f) => `<li><button type="button" class="photo-open" data-credit="${esc(f.credit || "")}"><img src="${esc(f.src)}" alt="${esc(plain(f.alt || ""))}" loading="lazy"><span class="visually-hidden"> (enlarge)</span></button></li>`).join("")}</ul></div>`;
  const typeRow = (g, ps, id) => `<div class="type-group" id="${esc(id)}"><div class="type-top"><h3 class="type-head" id="${esc(id)}-h">${esc(g.title)} <span class="type-count">(${ps.length})</span></h3><div class="row-btns" hidden><button type="button" class="row-btn" data-dir="-1"><span aria-hidden="true">←</span><span class="visually-hidden">Scroll ${esc(g.title)} back</span></button><button type="button" class="row-btn" data-dir="1"><span aria-hidden="true">→</span><span class="visually-hidden">Scroll ${esc(g.title)} forward</span></button></div></div>${g.description ? `<p class="res-note">${rich(g.description)}</p>` : ""}<ul class="project-grid swipe-row" aria-labelledby="${esc(id)}-h">${ps.map((p) => projectCard(p, true)).join("")}</ul></div>`;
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
    /* A row of large figures (a tally). Five figures share one row on wide screens. */
    const figs = (F) => F.length ? `<ul class="figures${F.length === 5 ? " figures-5" : ""}">${F.map((f) => `<li><strong>${esc(f.value)}</strong><span>${rich(f.label)}</span></li>`).join("")}</ul>` : "";
    const parts = [];
    if (D.projects.length) {
      /* Cards grouped by type (researchGroups), newest first within each group. */
      /* Groups with a "page" (Leadership, Collaborations) appear on the Networks page instead. */
      const typed = groups.filter((g) => !g.page).map((g) => [g, D.projects.filter((p) => p.group === g.id).sort((a, b) => (Number(a.rowOrder) || 0) - (Number(b.rowOrder) || 0) || byStart(a, b))]).filter(([, ps]) => ps.length);
      const other = D.projects.filter((p) => !groupMap.has(p.group));
      if (other.length) typed.push([{ id: "more", title: "More projects" }, other]);
      parts.push(["projects", title("projects", "Projects"), sec("projects", "projects", "Projects",
        `${figs(list((T.projects || {}).figures))}
        ${typed.map(([g, ps]) => typeRow(g, ps, "type-" + g.id)).join("")}`)]);
    }
    if (list(eng.columns).length || list(eng.figures).length) parts.push(["engagement", title("engagement", "Policy, partners, and the public"), sec("engagement", "engagement", "Policy, partners, and the public",
      `${figs(list(eng.figures))}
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
      wide("upcoming", "Upcoming events", up.length ? `<div class="type-group news-row"><div class="type-top"><span></span><div class="row-btns" hidden><button type="button" class="row-btn" data-dir="-1"><span aria-hidden="true">←</span><span class="visually-hidden">Scroll upcoming events back</span></button><button type="button" class="row-btn" data-dir="1"><span aria-hidden="true">→</span><span class="visually-hidden">Scroll upcoming events forward</span></button></div></div><ul class="swipe-row" aria-label="Upcoming events">${up.map((n) => newsCard(n)).join("")}</ul></div>` : `<p class="empty">No events are scheduled right now.</p>`) +
      (past.length ? wide("news", "News and past events", `<ul class="rows">${past.map(newsRow).join("")}</ul>`) : "") +
      (media.length ? wide("media", "Media", `<p class="res-note">Recordings, interviews, and press coverage. Links marked <span aria-hidden="true">↗︎</span><span class="visually-hidden">with an arrow</span> open the original site in a new tab.</p>` +
        mg.map(([k, t]) => `<h3 class="res-group" id="media-${k}">${esc(t)}</h3><ul class="rows">${media.filter((r) => r.group === k).map(mediaRow).join("")}</ul>`).join("") +
        (media.some((r) => !MEDIA_GROUPS.some(([k]) => k === r.group)) ? `<h3 class="res-group">More</h3><ul class="rows">${media.filter((r) => !MEDIA_GROUPS.some(([k]) => k === r.group)).map(mediaRow).join("")}</ul>` : "")) : "");
  };

  pages.resources = () => {
    setTitle("Resources");
    const R = D.resources;
    const resRow = (r) => `<li><p class="k">${esc(r.type)}${r.year ? `<br>${esc(r.year)}` : ""}</p><div><h3 class="t">${r.url ? (/\.pdf$/i.test(r.url) ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${emph(r.title)}<span class="visually-hidden"> (opens in a new tab)</span></a> <span class="file-tag">PDF</span>` : `<a href="${esc(r.url)}">${emph(r.title)}</a>`) : emph(r.title)}</h3><p>${rich(r.description)}</p>${r.license ? `<p class="sub">${esc(r.license)}</p>` : ""}</div></li>`;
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

  pages.search = () => {
    setTitle("Search");
    const q = (param("q") || "").trim();
    return head("Search", "") +
      `<section class="wrap wide-sec" aria-label="Search results">
        <form class="filters search-big" role="search" action="search.html" method="get">
          <div class="span-all"><label for="s-q">Search research, the CV, news, media, and resources</label><input id="s-q" name="q" type="search" value="${esc(q)}" autocomplete="off"></div>
        </form>
        <p class="result-count" id="search-count" role="status" aria-live="polite"></p>
        <div id="search-results"></div>
      </section>`;
  };

  const initSearch = () => {
    const input = document.getElementById("s-q");
    const out = document.getElementById("search-results");
    const count = document.getElementById("search-count");
    /* CV entries are searchable one by one, and link to their section of the CV. */
    const cvHits = [];
    let sec = ["", "CV"];
    String(D.cv.text || "").split("\n").forEach((l) => {
      const h = l.match(/^##\s+(.*)$/);
      if (h && !l.startsWith("###")) { sec = ["cv-" + slug(h[1]), h[1]]; return; }
      const it = l.match(/^-\s+(.*)$/);
      if (it) { const t = it[1].replace(/\*\*/g, ""); cvHits.push({ group: "CV", title: plain(sec[1]), url: `cv.html#${sec[0]}`, text: plain(t).slice(0, 220) + (t.length > 220 ? "…" : ""), hay: [t, sec[1]] }); }
    });
    const index = [].concat(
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
    ).map((r) => Object.assign(r, { hay: r.hay.filter(Boolean).join(" ").replace(/\*/g, "").toLowerCase() }));

    const run = () => {
      const raw = input.value.trim();
      const q = raw.toLowerCase();
      if (!q) { out.innerHTML = ""; count.textContent = "Type a word or name to search the site."; return; }
      const terms = q.split(/\s+/);
      const hits = index.filter((r) => terms.every((t) => r.hay.includes(t)));
      count.textContent = hits.length ? `${hits.length} result${hits.length === 1 ? "" : "s"} for “${raw}”` : `No results for “${raw}”. Try a shorter or different word.`;
      const gs = [...new Set(hits.map((h) => h.group))];
      out.innerHTML = gs.map((g, i) => `<section class="year-group" aria-labelledby="sg-${i}"><h2 id="sg-${i}">${esc(g)}</h2><ul class="rows">${hits.filter((h) => h.group === g).map((h) => `<li><p class="k">${esc(g)}</p><div><h3 class="t"><a href="${esc(h.url)}">${esc(h.title)}</a></h3><p class="sub">${esc(h.text)}</p></div></li>`).join("")}</ul></section>`).join("");
    };
    input.addEventListener("input", run);
    input.closest("form").addEventListener("submit", (e) => { e.preventDefault(); history.replaceState(null, "", "search.html?q=" + encodeURIComponent(input.value.trim())); run(); });
    run();
  };

  pages.notfound = () => {
    setTitle("Page not found");
    return head("Page not found", "The page you’re looking for doesn’t exist or has moved.") +
      split("next", "Try instead", `<p class="prose"><a class="inline-link" href="index.html">Go to the home page</a> or <a class="inline-link" href="search.html">search the site</a>.</p>`);
  };

  /* Name pronunciation: plays the recording in place. */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest && e.target.closest(".pron-pill[data-audio]");
    if (!btn) return;
    const a = btn._audio || (btn._audio = new Audio(btn.dataset.audio));
    a.currentTime = 0;
    btn.classList.add("is-playing");
    a.onended = a.onerror = () => btn.classList.remove("is-playing");
    a.play().catch(() => btn.classList.remove("is-playing"));
  });

  /* ---------- header ---------- */

  /* The main menu, in order. The last item goes to the Lab’s own website. */
  const NAV = [["biography.html", "Biography", "biography"], ["research.html", "Research", "research"], ["cv.html", "CV", "cv"], ["networks.html", "Networks", "networks"], ["resources.html", "Resources", "resources"], ["news.html", "News and events", "news"]];
  const navKey = { project: "research" }[page] || page;
  /* The name is set in one even weight (the U&AI Lab logo bolds its first word; this site does not). */
  const logoHtml = esc(S.name);
  const labLink = S.labUrl ? `<a href="${esc(S.labUrl)}">U&amp;AI Lab<span aria-hidden="true"> ↗︎</span></a>` : "";

  /* The header is one bar: the search button and the name, with the menu tabs on a second line at the top of
     the page. After scrolling down, the name and search shrink to the size of the tabs and join them in one row.
     Whenever the tabs cannot fit on one row, all of them fold into a three-line (burger) menu. */
  document.getElementById("site-header").innerHTML = `
    <div class="wrap hd-bar">
      <div class="hd-left">
        <button type="button" class="burger" aria-expanded="false" aria-controls="main-nav"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="b-open" d="M3 6.5h18M3 12h18M3 17.5h18" stroke="currentColor" stroke-width="1.8" fill="none"/><path class="b-close" d="M5.5 5.5l13 13M18.5 5.5l-13 13" stroke="currentColor" stroke-width="1.8" fill="none"/></svg><span class="visually-hidden">Menu</span></button>
        <a class="search-link" href="search.html"${page === "search" ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="1.8"/></svg><span class="visually-hidden">Search</span></a>
      </div>
      <nav class="quick" id="main-nav" aria-label="Main">
        ${NAV.map(([h, l, k]) => `<a href="${h}"${k === navKey ? ' aria-current="page"' : ""}>${esc(l)}</a>`).join("")}${labLink}
      </nav>
      <a class="logo" href="index.html">${logoHtml}</a>
    </div>`;

  (() => {
    const head = document.getElementById("site-header"), btn = head.querySelector(".burger"), nav = document.getElementById("main-nav");
    if (!btn || !nav) return;
    const setOpen = (open, focusBtn) => {
      btn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
      if (!open && focusBtn) btn.focus();
    };
    btn.addEventListener("click", () => { const open = btn.getAttribute("aria-expanded") !== "true"; setOpen(open); if (open) { const first = nav.querySelector("a"); if (first) first.focus(); } });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) setOpen(false, true); });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("click", (e) => { if (nav.classList.contains("open") && !head.contains(e.target)) setOpen(false); });

    /* Fold the tabs into the burger only when they do not fit on one row: show them in a row, measure, decide. */
    const fit = () => {
      const wasOpen = nav.classList.contains("open");
      head.classList.remove("collapsed");
      nav.classList.remove("open");
      /* While the name is still shrinking, count the room it will free up (its width scales with its font size). */
      let room = nav.clientWidth;
      if (head.classList.contains("scrolled")) {
        const logo = head.querySelector(".logo"), now = parseFloat(getComputedStyle(logo).fontSize);
        const end = parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.25;
        if (now > end) room += logo.getBoundingClientRect().width * (1 - end / now);
      }
      const tooWide = nav.scrollWidth > room + 1;
      head.classList.toggle("collapsed", tooWide);
      if (tooWide && wasOpen) nav.classList.add("open");
      else if (wasOpen) btn.setAttribute("aria-expanded", "false");
    };
    let fitTimer = 0;
    const queueFit = (ms) => { clearTimeout(fitTimer); fitTimer = setTimeout(fit, typeof ms === "number" ? ms : 60); };

    /* Scrolled down: the compact bar. Two thresholds stop the header flickering as it changes height. */
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const y = window.scrollY, was = head.classList.contains("scrolled");
      const now = was ? y > 8 : y > 80;
      /* Re-check the fit once the name has finished shrinking or growing. */
      if (now !== was) { head.classList.toggle("scrolled", now); fit(); }
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    /* Re-check the fit when the window resizes, the fonts load, or the name finishes shrinking. */
    window.addEventListener("resize", () => queueFit());
    head.querySelector(".logo").addEventListener("transitionend", () => queueFit());
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => queueFit());
    onScroll();
    fit();
  })();

  /* ---------- footer ---------- */

  const legal = [
    `<span>© ${new Date().getFullYear()} ${esc(S.copyrightHolder || S.name)}</span>`,
    S.privacyNote ? `<span>${esc(S.privacyNote)}</span>` : "",
    `<a href="accessibility.html">Accessibility</a>`,
    S.lastUpdated ? `<span>Last updated <time datetime="${esc(String(S.lastUpdated).slice(0, 7))}">${esc(parseDate(S.lastUpdated).toLocaleDateString("en-CA", { month: "long", year: "numeric" }))}</time></span>` : ""
  ].filter(Boolean).join("");
  const elsewhere = list(S.links).filter((l) => l && l.url);
  /* Small one-colour marks for footer links (drawn here, so no third-party files load). */
  const ICONS = {
    linkedin: '<rect x="1" y="1" width="22" height="22" rx="3.5"/><g fill="var(--panel)"><circle cx="6.6" cy="6.7" r="1.9"/><rect x="4.9" y="9.6" width="3.4" height="9.6"/><path d="M10.6 9.6h3.2v1.4c.6-1 1.8-1.7 3.4-1.7 2.6 0 3.6 1.6 3.6 4.4v5.5h-3.4v-4.9c0-1.4-.4-2.2-1.6-2.2-1.3 0-1.9.9-1.9 2.2v4.9h-3.3z"/></g>',
    scholar: '<path d="M12 1.5 1 9.6h5.1a7 7 0 0 0 11.8 0H23z"/><circle cx="12" cy="16" r="6.5"/><circle cx="12" cy="16" r="3.4" fill="var(--panel)"/>',
    orcid: '<circle cx="12" cy="12" r="11"/><g fill="var(--panel)"><circle cx="7.6" cy="6.9" r="1.3"/><rect x="6.6" y="9.1" width="2" height="8.6"/><path d="M10.6 9.1h3.3c3 0 4.8 1.8 4.8 4.3s-1.8 4.3-4.8 4.3h-3.3zm2 1.8v5h1.2c1.9 0 3-1 3-2.5s-1.1-2.5-3-2.5z"/></g>'
  };
  const linkItem = (l) => ICONS[l.icon]
    ? `<li class="has-icon"><a href="${esc(l.url)}"><svg class="ft-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor">${ICONS[l.icon]}</svg>${esc(l.label)}</a></li>`
    : `<li><a href="${esc(l.url)}">${esc(l.label)}</a></li>`;
  document.getElementById("site-footer").innerHTML = `
    <div class="wrap ft-grid">
      <div>
        <p class="big ft-logo">${logoHtml}</p>
        ${S.role ? `<p style="margin-top:0.75rem">${rich(S.role)}</p>` : ""}
        ${S.email ? `<p style="margin-top:0.75rem"><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>` : ""}
      </div>
      <nav aria-labelledby="ft-nav"><h2 id="ft-nav">Explore</h2><ul>${NAV.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join("")}${labLink ? `<li>${labLink}</li>` : ""}<li><a href="biography.html#bios">Speaker and media kit</a></li></ul></nav>
      ${elsewhere.length ? `<nav aria-labelledby="ft-links"><h2 id="ft-links">Elsewhere</h2><ul class="arrow-list">${elsewhere.map(linkItem).join("")}</ul></nav>` : ""}
      ${S.landAcknowledgement ? `<div><h2>Land acknowledgement</h2><p class="land-ack">${esc(S.landAcknowledgement)}</p></div>` : ""}
    </div>
    <div class="wrap ft-legal">${legal}</div>`;

  /* ---------- render ---------- */

  main.innerHTML = (pages[page] || pages.notfound)();

  /* Every *Title* written in the data files shows in italics wherever it appears. Menus (<option>) can't show
     italics, so there the asterisks are just removed. This works on text, never on HTML, so it stays safe. */
  const italicize = (root) => {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const hits = [];
    for (let n = walk.nextNode(); n; n = walk.nextNode()) if (n.nodeValue.includes("*") && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) hits.push(n);
    hits.forEach((n) => {
      if (n.parentNode.nodeName === "OPTION") { n.nodeValue = n.nodeValue.replace(ITAL, "$1"); return; }
      const parts = n.nodeValue.split(/\*([^*\n]+)\*/);
      if (parts.length < 2) return;
      const frag = document.createDocumentFragment();
      parts.forEach((t, i) => {
        if (i % 2) { const em = document.createElement("em"); em.textContent = t; frag.appendChild(em); }
        else if (t) frag.appendChild(document.createTextNode(t));
      });
      n.parentNode.replaceChild(frag, n);
    });
  };
  if (page === "search") initSearch();
  /* Enlarged photos: clicking a photo (in a photo strip or at the top of a project page) opens it over a
     dimmed page, with its credit underneath. Left and right arrow keys or the on-screen arrows move through
     the strip; clicking the photo again, clicking outside it, the close button, or Escape closes it. */
  {
    const opens = document.querySelectorAll(".photo-open");
    if (opens.length) {
      const dlg = document.createElement("dialog");
      dlg.className = "lightbox";
      dlg.setAttribute("aria-label", "Enlarged photo");
      dlg.innerHTML = `<button type="button" class="lb-btn lb-close"><span aria-hidden="true">✕</span><span class="visually-hidden">Close</span></button>
        <button type="button" class="lb-btn lb-prev"><span aria-hidden="true">←</span><span class="visually-hidden">Previous photo</span></button>
        <figure class="lb-fig"><img alt=""><figcaption></figcaption></figure>
        <button type="button" class="lb-btn lb-next"><span aria-hidden="true">→</span><span class="visually-hidden">Next photo</span></button>
        <p class="lb-count" aria-live="polite"></p>`;
      document.body.append(dlg);
      const img = dlg.querySelector("img"), cap = dlg.querySelector("figcaption"), count = dlg.querySelector(".lb-count");
      const prev = dlg.querySelector(".lb-prev"), next = dlg.querySelector(".lb-next");
      let set = [], at = 0, opener = null;
      const show = (i) => {
        at = (i + set.length) % set.length;
        const b = set[at], src = b.querySelector("img");
        img.src = src.currentSrc || src.src;
        img.alt = src.alt;
        cap.innerHTML = emph(b.dataset.credit || "");
        cap.hidden = !b.dataset.credit;
        count.textContent = set.length > 1 ? `${at + 1} of ${set.length}` : "";
        prev.hidden = next.hidden = set.length < 2;
      };
      const close = () => { if (dlg.open) dlg.close(); };
      opens.forEach((b) => b.addEventListener("click", () => {
        const strip = b.closest(".photo-strip");
        set = strip ? [...strip.querySelectorAll(".photo-open")] : [b];
        opener = b;
        show(set.indexOf(b));
        document.documentElement.classList.add("lb-on");
        dlg.showModal();
      }));
      dlg.addEventListener("close", () => {
        document.documentElement.classList.remove("lb-on");
        if (opener) { opener.focus(); opener.scrollIntoView({ block: "nearest", inline: "nearest" }); }
      });
      prev.addEventListener("click", () => show(at - 1));
      next.addEventListener("click", () => show(at + 1));
      dlg.querySelector(".lb-close").addEventListener("click", close);
      dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target === img || e.target.classList.contains("lb-fig")) close(); });
      dlg.addEventListener("keydown", (e) => {
        if (set.length < 2) return;
        if (e.key === "ArrowLeft") { e.preventDefault(); show(at - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); show(at + 1); }
      });
    }
  }
  /* Research page: each project type is a row that scrolls sideways. The arrow buttons (for mouse users)
     show only when a row has more cards than fit, and dim at either end. */
  {
    document.querySelectorAll(".type-group").forEach((g) => {
      const row = g.querySelector(".swipe-row, .photo-strip"), box = g.querySelector(".row-btns");
      if (!row || !box) return;
      const [back, fwd] = box.querySelectorAll(".row-btn");
      const update = () => {
        const max = row.scrollWidth - row.clientWidth;
        box.hidden = max <= 2;
        back.disabled = row.scrollLeft <= 2;
        fwd.disabled = row.scrollLeft >= max - 2;
      };
      box.addEventListener("click", (e) => { const b = e.target.closest(".row-btn"); if (b) row.scrollBy({ left: Number(b.dataset.dir) * row.clientWidth * 0.9, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
      row.addEventListener("scroll", update, { passive: true });
      row.querySelectorAll("img").forEach((i) => i.addEventListener("load", update));
      window.addEventListener("resize", update);
      update();
    });
  }
  if (page === "cv") { const b = document.getElementById("print-cv"); if (b) b.addEventListener("click", () => window.print()); }
  italicize(document.body);
  new MutationObserver((changes) => changes.forEach((c) => c.addedNodes.forEach((x) => {
    if (x.nodeType === 1) italicize(x);
    else if (x.nodeType === 3 && x.parentNode) italicize(x.parentNode);
  }))).observe(document.body, { childList: true, subtree: true });

  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }
})();

/* Click-to-load players: the outside player is added only after a click. Copy buttons for the bios. */
document.addEventListener("click", (e) => {
  const copy = e.target.closest && e.target.closest(".copy-btn");
  if (copy) {
    const box = document.getElementById(copy.dataset.copy);
    if (box && navigator.clipboard) {
      const label = copy.textContent;
      navigator.clipboard.writeText(box.innerText.trim()).then(() => { copy.textContent = "Copied"; setTimeout(() => { copy.textContent = label; }, 2000); });
    }
    return;
  }
  const btn = e.target.closest && e.target.closest(".play-btn");
  if (!btn) return;
  const box = btn.closest(".player");
  const f = document.createElement("iframe");
  f.src = box.dataset.src;
  f.title = `Player: ${box.dataset.title}`;
  f.loading = "lazy";
  f.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
  f.allowFullscreen = true;
  f.referrerPolicy = "strict-origin-when-cross-origin";
  box.replaceChildren(f);
  box.classList.add("is-loaded");
  f.focus();
});
