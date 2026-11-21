/* Site behaviour: layout chrome, dark mode, search, listings, post pages.
   Content comes from data.js — you shouldn't need to edit this file. */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var POSTS = (window.POSTS || []).slice();
  var PROJECTS = window.PROJECTS || [];
  var body = document.body;
  var ROOT = body.getAttribute("data-root") || "";
  var PAGE = body.getAttribute("data-page") || "";
  var PER_PAGE = 10;

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function fmtDate(iso) {
    if (!iso) return "";
    var p = String(iso).split("-");
    return p.length === 3 ? p[1] + "-" + p[2] + "-" + p[0] : iso;
  }
  function readTime(words) {
    if (!words) return "";
    var mins = Math.max(1, Math.round(words / 200));
    return mins + (mins === 1 ? " minute" : " minutes") + " read (About " + words + " words)";
  }
  function slugify(s) {
    return String(s).toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-") || "section";
  }
  function postUrl(p) { return ROOT + (p.section === "article" ? "articles/" : "blog/") + p.file; }
  function sectionLabel(s) { return s === "article" ? "Articles" : "Blog"; }
  function sectionHref(s) { return ROOT + (s === "article" ? "articles.html" : "blog.html"); }
  POSTS.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });

  // Logo: doodle rocket, drawn inline so its outline follows the site's light/dark toggle.
  var MARK = '<svg class="mark" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" focusable="false"><g transform="translate(32 32) rotate(45) scale(0.8) translate(-32 -33)"><g transform="translate(-1 1)"><path d="M27 46 C25.50 52 29 57 32 62 C35 57 38.50 52 37 46 Z" fill="#ff9d2e"/><path d="M29.60 46 C29.20 50 30.60 53.50 32 57 C33.40 53.50 34.80 50 34.40 46 Z" fill="#ffd84a"/><path d="M23 32 C17 35 14.50 40 14.50 47.50 C18 45 21 43.50 23.50 43 Z" fill="#ef5f4f"/><path d="M41 32 C47 35 49.50 40 49.50 47.50 C46 45 43 43.50 40.50 43 Z" fill="#ef5f4f"/><path d="M26 42 L38 42 L36.50 47 L27.50 47 Z" fill="#9aa1ab"/><path d="M32 4 C40.50 10 43.50 19.50 42.50 30 L41.20 42.50 L22.80 42.50 L21.50 30 C20.50 19.50 23.50 10 32 4 Z" fill="#fbf7ee"/><path d="M32 4 C36.60 7.30 39.60 11.50 41.10 16.50 L22.90 16.50 C24.40 11.50 27.40 7.30 32 4 Z" fill="#ef5f4f"/><circle cx="32" cy="26.50" r="5.30" fill="#5fb3ea"/><path d="M29.60 24.60 C30.20 23.20 31.40 22.60 32.80 22.70" fill="none" stroke="#ffffff" stroke-width="1.60" stroke-linecap="round"/></g><g class="ink" fill="none" stroke="currentColor" stroke-width="1.50" stroke-linecap="round" stroke-linejoin="round"><path d="M27 46 C25.96 53.43, 27.60 57.48, 30.00 63.74 M27.79 47.84 C25.86 50.50, 27.82 58.72, 33.11 61.16 M32 62 C36.67 58.90, 40.40 53.37, 38.73 47.82 M31.23 62.56 C36.17 58.04, 39.37 52.10, 39.13 48.12 M36.65 45.22 C33.76 45.56, 28.97 45.37, 26.21 46.66 M37.24 45.94 C33.82 46.47, 30.36 45.93, 27.41 45.83"/><path d="M29.60 46 C28.06 50.29, 32.17 51.66, 30.00 55.08 M29.56 45.28 C27.71 48.99, 31.20 53.92, 33.42 57.55 M32 57 C33.95 55.03, 34.87 49.86, 32.83 46.35 M32.07 57.07 C32.80 54.01, 35.96 49.06, 32.33 44.76 M34.08 45.90 C32.40 46.33, 31.11 46.23, 29.32 45.95 M34.37 45.81 C32.85 46.00, 31.08 45.80, 29.53 45.80"/><path d="M23 32 C18.27 34.14, 15.03 39.84, 12.50 45.92 M22.12 32.72 C18.27 34.48, 12.27 39.11, 16.23 49.44 M14.50 47.50 C17.43 46.16, 19.25 41.84, 22.63 41.88 M15.41 47.07 C20.22 44.97, 22.45 41.53, 21.83 42.99 M22.44 43.38 C23.27 39.80, 23.59 36.26, 22.57 31.06 M23.11 43.32 C22.73 38.47, 23.54 35.07, 23.34 32.38"/><path d="M41 32 C46.67 33.00, 48.99 41.52, 47.50 46.26 M39.28 30.16 C46.42 34.98, 49.05 37.80, 51.54 46.22 M49.50 47.50 C44.30 45.78, 43.42 44.33, 40.34 44.41 M51.25 46.58 C46.44 44.44, 44.73 45.09, 39.24 44.23 M41.31 44.01 C41.32 39.48, 41.61 36.34, 40.79 32.43 M40.88 42.96 C40.18 39.01, 41.28 34.50, 40.73 32.12"/><path d="M26.52 41.07 C27.92 42.98, 30.56 40.94, 38.06 43.13 M26.16 41.98 C30.20 42.07, 33.26 41.74, 37.58 41.58 M37.75 42.46 C37.69 42.90, 36.87 44.46, 36.72 46.73 M38.12 42.00 C37.60 42.88, 37.61 44.35, 36.53 46.81 M36.41 47.36 C34.14 47.57, 31.70 47.50, 27.30 47.88 M36.43 46.93 C34.66 46.96, 32.18 46.92, 27.54 47.28 M27.81 46.94 C26.72 45.76, 26.79 43.63, 26.23 42.50 M27.31 47.25 C27.25 45.77, 26.76 44.56, 26.16 42.21"/><path d="M32 4 C40.99 9.72, 44.92 20.38, 40.50 29.44 M32.61 5.04 C40.82 10.96, 42.00 19.29, 40.56 31.50 M42.52 30.48 C43.07 34.17, 40.26 38.80, 40.71 43.32 M43.03 29.57 C42.00 32.94, 41.81 35.70, 41.22 42.21 M39.80 41.12 C35.08 41.76, 32.20 41.75, 21.29 44.02 M40.70 42.07 C35.92 42.08, 32.08 41.58, 22.07 43.26 M21.82 42.17 C23.44 38.89, 21.54 36.35, 22.27 30.00 M23.29 42.01 C22.69 39.53, 21.72 36.40, 22.03 30.15 M21.50 30 C21.68 20.57, 24.87 11.18, 32.97 5.94 M21.60 31.62 C19.04 18.32, 21.27 12.01, 32.45 4.86 M32 4 C32 4, 32 4, 32 4 M32 4 C32 4, 32 4, 32 4"/><path d="M32 4 C35.49 5.87, 39.99 10.06, 39.10 16.28 M31.77 2.48 C35.07 8.75, 39.87 9.98, 39.48 14.79 M40.80 15.53 C34.14 16.65, 28.09 16.36, 23.17 16.28 M41.52 15.79 C37.40 16.22, 34.15 16.95, 22.31 16.46 M22.90 16.50 C24.63 10.26, 26.43 8.23, 30.12 4.82 M24.73 16.48 C26.28 13.68, 27.83 9.04, 31.23 5.01 M32 4 C32 4, 32 4, 32 4 M32 4 C32 4, 32 4, 32 4"/><path d="M23.77 35.88 C26.48 35.36, 30.00 35.28, 41.33 37.52 M21.75 36.27 C30.65 36.01, 37.69 35.77, 42.13 37.03"/><path d="M30.62 21.17 C31.44 20.78, 33.07 20.74, 33.84 21.07 C34.60 21.40, 34.66 22.21, 35.22 23.15 C35.79 24.09, 37.33 25.46, 37.21 26.72 C37.10 27.98, 35.43 29.90, 34.53 30.70 C33.64 31.49, 32.63 31.30, 31.82 31.49 C31.02 31.68, 30.42 32.38, 29.69 31.82 C28.95 31.26, 27.92 29.36, 27.42 28.14 C26.92 26.92, 26.06 25.73, 26.70 24.50 C27.33 23.26, 30.38 21.31, 31.23 20.72 C32.08 20.14, 32.04 20.72, 31.80 20.98 M30.03 22.71 C30.93 22.43, 31.80 22.54, 32.99 22.60 C34.17 22.67, 36.46 22.20, 37.14 23.10 C37.82 23.99, 37.42 26.57, 37.06 27.97 C36.71 29.36, 35.82 30.60, 35.01 31.48 C34.20 32.37, 33.01 33.42, 32.20 33.30 C31.39 33.18, 31.00 31.75, 30.14 30.76 C29.28 29.77, 27.44 28.48, 27.05 27.36 C26.65 26.24, 27.52 25.15, 27.78 24.04 C28.03 22.94, 28.14 21.01, 28.57 20.72 C29.00 20.43, 30.20 22.02, 30.35 22.29"/><path d="M18.16 51.51 C18.37 53.11, 18.05 53.96, 17.75 59.74 M18.51 51.12 C18.45 52.53, 18.83 54.58, 18.26 59.02"/><path d="M44.85 51.08 C45.95 52.44, 45.61 53.49, 45.28 57.58 M45.62 50.86 C45.20 52.32, 45.39 53.94, 45.44 57.44"/><path d="M24.26 54.76 C23.73 56.08, 24.55 57.38, 24.16 60.59 M24.22 55.25 C24.20 56.89, 24.27 58.35, 24.07 60.87"/></g></g></svg>';

  var ICONS = {
    github: '<svg class="icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
    linkedin: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    moon: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>',
    sun: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v2.5M12 20v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M1.5 12H4M20 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/></svg>',
    search: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7"/><path d="M15.8 15.8L21.5 21.5"/></svg>',
    pin: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>',
    close: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  /* ---------- theme ---------- */
  function effectiveTheme() {
    var t = document.documentElement.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch (e) { /* storage unavailable */ }
    updateThemeUI(t);
  }
  function updateThemeUI(t) {
    var btn = $("#theme-toggle");
    if (btn) {
      btn.innerHTML = t === "dark" ? ICONS.sun : ICONS.moon;
      btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
    var light = $("#hljs-light"), dark = $("#hljs-dark");
    if (light && dark) { light.disabled = t === "dark"; dark.disabled = t !== "dark"; }
  }

  /* ---------- chrome ---------- */
  function renderHeader() {
    var el = $("#site-header");
    if (!el) return;
    var current = PAGE === "post" ? (body.getAttribute("data-section") === "article" ? "articles" : "blog") : PAGE;
    var nav = (SITE.nav || []).map(function (n) {
      return '<a href="' + ROOT + esc(n.href) + '"' + (n.page === current ? ' class="is-active" aria-current="page"' : "") + ">" + esc(n.label) + "</a>";
    }).join("");
    el.className = "navbar";
    el.innerHTML =
      '<div class="container">' +
        '<a class="brand" href="' + ROOT + 'index.html">' + MARK + esc(SITE.brand) + "</a>" +
        '<nav class="nav-menu" aria-label="Main">' + nav + "</nav>" +
        '<div class="nav-icons">' +
          '<button id="theme-toggle" type="button"></button>' +
          '<a href="' + esc(SITE.github) + '" aria-label="GitHub" target="_blank" rel="noopener">' + ICONS.github + "</a>" +
          '<button id="search-open" type="button" aria-label="Search">' + ICONS.search + "</button>" +
        "</div>" +
      "</div>";
    $("#theme-toggle").addEventListener("click", function () { setTheme(effectiveTheme() === "dark" ? "light" : "dark"); });
    $("#search-open").addEventListener("click", openSearch);
  }

  function renderProfile() {
    var el = $("#profile-widget");
    if (!el) return;
    var fields = (SITE.fields || []).map(function (f) { return "<span>" + esc(f) + "</span>"; }).join("");
    el.className = "card";
    el.innerHTML =
      '<div class="card-content profile">' +
        '<img class="avatar" src="' + ROOT + esc(SITE.avatar) + '" alt="' + esc(SITE.name) + '">' +
        '<p class="name">' + esc(SITE.name) + "</p>" +
        '<p class="fields">' + fields + "</p>" +
        '<span class="location">' + ICONS.pin + esc(SITE.location) + "</span>" +
        '<div class="socials">' +
          '<a href="' + esc(SITE.github) + '" aria-label="GitHub" target="_blank" rel="noopener">' + ICONS.github + "</a>" +
          '<a href="' + esc(SITE.linkedin) + '" aria-label="LinkedIn" target="_blank" rel="noopener">' + ICONS.linkedin + "</a>" +
        "</div>" +
      "</div>";
  }

  function renderFooter() {
    var el = $("#site-footer");
    if (!el) return;
    el.className = "footer";
    el.innerHTML =
      '<div class="container">' +
        '<div class="left"><a href="' + ROOT + 'index.html" aria-label="Home">' + MARK + "</a>" +
        "<span>&copy; " + esc(SITE.copyright) + " " + esc(SITE.name) + "</span></div>" +
        '<div class="right">' +
          '<a href="' + esc(SITE.github) + '" aria-label="GitHub" target="_blank" rel="noopener">' + ICONS.github + "</a>" +
          '<a href="' + esc(SITE.linkedin) + '" aria-label="LinkedIn" target="_blank" rel="noopener">' + ICONS.linkedin + "</a>" +
        "</div>" +
      "</div>";
  }

  /* ---------- search ---------- */
  var searchIndex = null, searchSel = -1;
  function buildIndex() {
    var items = [
      { group: "Pages", title: "Home", sub: SITE.name, url: ROOT + "index.html" },
      { group: "Pages", title: "Curriculum", sub: "Experience, research, education, skills", url: ROOT + "curriculum.html" },
      { group: "Pages", title: "Blog", sub: "Notes on projects, work and other topics", url: ROOT + "blog.html" },
      { group: "Pages", title: "Articles", sub: "Academic posts", url: ROOT + "articles.html" },
      { group: "Pages", title: "Projects", sub: "Public GitHub projects", url: ROOT + "projects.html" }
    ];
    POSTS.forEach(function (p) {
      items.push({ group: sectionLabel(p.section), title: p.title, sub: p.subtitle || "", tags: p.tags || [], url: postUrl(p) });
    });
    PROJECTS.forEach(function (p) {
      items.push({ group: "Projects", title: p.title, sub: p.summary, tags: (p.tags || []).concat([p.stack, p.repo]), url: ROOT + "projects.html#" + p.repo });
    });
    return items;
  }
  function ensureSearchDom() {
    if ($("#search-overlay")) return;
    var o = document.createElement("div");
    o.id = "search-overlay";
    o.className = "search-overlay";
    o.setAttribute("role", "dialog");
    o.setAttribute("aria-modal", "true");
    o.setAttribute("aria-label", "Search");
    o.innerHTML =
      '<div class="search-box">' +
        '<div class="search-head">' + ICONS.search +
          '<input id="search-input" type="text" enterkeyhint="go" placeholder="Search posts, articles and projects" autocomplete="off" spellcheck="false">' +
          '<button type="button" id="search-close" aria-label="Close search">' + ICONS.close + "</button>" +
        "</div>" +
        '<div class="search-results" id="search-results"></div>' +
      "</div>";
    document.body.appendChild(o);
    o.addEventListener("click", function (e) { if (e.target === o) closeSearch(); });
    $("#search-close").addEventListener("click", closeSearch);
    $("#search-input").addEventListener("input", function () { runSearch(this.value); });
    $("#search-input").addEventListener("keydown", function (e) {
      var links = $all("#search-results a");
      if (e.key === "ArrowDown") { e.preventDefault(); searchSel = Math.min(links.length - 1, searchSel + 1); markSel(links); }
      else if (e.key === "ArrowUp") { e.preventDefault(); searchSel = Math.max(0, searchSel - 1); markSel(links); }
      else if (e.key === "Enter" && links[searchSel]) { e.preventDefault(); window.location.href = links[searchSel].href; }
    });
  }
  function markSel(links) {
    links.forEach(function (a, i) { a.classList.toggle("is-selected", i === searchSel); });
    if (links[searchSel]) links[searchSel].scrollIntoView({ block: "nearest" });
  }
  function runSearch(q) {
    var out = $("#search-results");
    q = (q || "").trim().toLowerCase();
    searchSel = -1;
    if (!q) { out.innerHTML = ""; return; }
    var terms = q.split(/\s+/);
    var words = function (str) { return str.toLowerCase().split(/[^a-z0-9+#]+/).filter(Boolean); };
    var hasPrefix = function (ws, t) { return ws.some(function (w) { return w.indexOf(t) === 0; }); };
    var hits = searchIndex.map(function (it) {
      var tw = words(it.title);
      var hw = tw.concat(words(it.sub + " " + (it.tags || []).join(" ")));
      if (!terms.every(function (t) { return hasPrefix(hw, t); })) return null;
      var score = terms.reduce(function (s, t) { return s + (hasPrefix(tw, t) ? 2 : 1); }, 0);
      return { it: it, score: score };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 20);
    if (!hits.length) { out.innerHTML = '<div class="search-none">No results for “' + esc(q) + "”.</div>"; return; }
    var groups = {}, order = [];
    hits.forEach(function (h) {
      if (!groups[h.it.group]) { groups[h.it.group] = []; order.push(h.it.group); }
      groups[h.it.group].push(h.it);
    });
    out.innerHTML = order.map(function (g) {
      return '<div class="search-group">' + esc(g) + "</div>" + groups[g].map(function (it) {
        return '<a href="' + esc(it.url) + '">' + esc(it.title) + (it.sub ? "<small>" + esc(it.sub) + "</small>" : "") + "</a>";
      }).join("");
    }).join("");
  }
  function openSearch() {
    if (!searchIndex) searchIndex = buildIndex();
    ensureSearchDom();
    $("#search-overlay").classList.add("is-open");
    var input = $("#search-input");
    input.value = "";
    runSearch("");
    setTimeout(function () { input.focus(); }, 0);
  }
  function closeSearch() {
    var o = $("#search-overlay");
    if (o) o.classList.remove("is-open");
  }
  document.addEventListener("keydown", function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || "") || (e.target && e.target.isContentEditable);
    if (e.key === "Escape") closeSearch();
    else if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); openSearch(); }
  });

  /* ---------- listings: blog & articles ---------- */
  function renderPostList() {
    var el = $("#post-list");
    if (!el) return;
    var section = el.getAttribute("data-section");
    var list = POSTS.filter(function (p) { return p.section === section; });
    var label = section === "article" ? "Articles" : "Blog";

    if (!list.length) {
      el.innerHTML = '<div class="card"><div class="card-content empty"><h1 class="page-title">' + label + '</h1><p>No posts yet.</p></div></div>';
      return;
    }
    var pages = Math.ceil(list.length / PER_PAGE);
    var m = /[?&]page=(\d+)/.exec(window.location.search);
    var cur = Math.min(pages, Math.max(1, m ? parseInt(m[1], 10) : 1));
    var slice = list.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);

    var html = slice.map(function (p) {
      var meta = '<span>' + fmtDate(p.date) + "</span>" +
        (p.updated && p.updated !== p.date ? "<span>Updated " + fmtDate(p.updated) + "</span>" : "") +
        '<a href="' + sectionHref(p.section) + '">' + label + "</a>" +
        (p.words ? "<span>" + readTime(p.words) + "</span>" : "");
      var tags = (p.tags || []).map(function (t) { return "<span>#" + esc(t) + "</span>"; }).join("");
      return '<article class="card entry"><div class="card-content">' +
        '<h2 class="entry-title"><a href="' + postUrl(p) + '">' + esc(p.title) + "</a></h2>" +
        '<div class="meta">' + meta + "</div>" +
        (p.subtitle ? '<p class="summary">' + esc(p.subtitle) + "</p>" : "") +
        '<div class="entry-foot"><div class="tags">' + tags + "</div>" +
        '<a class="button" href="' + postUrl(p) + '">Read More</a></div>' +
        "</div></article>";
    }).join("");

    if (pages > 1) {
      var base = window.location.pathname.split("/").pop() || "index.html";
      var link = function (n, text, cls) {
        return n < 1 || n > pages ? '<span class="is-disabled">' + text + "</span>"
          : '<a class="' + (cls || "") + '" href="' + base + "?page=" + n + '">' + text + "</a>";
      };
      var nums = "";
      for (var i = 1; i <= pages; i++) nums += i === cur ? '<span class="is-current">' + i + "</span>" : link(i, i);
      html += '<nav class="pagination" aria-label="Pages">' + link(cur - 1, "Previous") + nums + link(cur + 1, "Next") + "</nav>";
    }
    el.innerHTML = html;
  }

  /* ---------- projects ---------- */
  function renderProjects() {
    var el = $("#project-list");
    if (!el) return;
    el.innerHTML = PROJECTS.map(function (p) {
      var url = SITE.github + "/" + p.repo;
      var facts = (p.facts || []).length ? '<ul class="facts">' + p.facts.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" : "";
      var tags = (p.tags || []).map(function (t) { return "<span>#" + esc(t) + "</span>"; }).join("");
      return '<article class="card entry" id="' + esc(p.repo) + '"><div class="card-content">' +
        '<h2 class="entry-title"><a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(p.title) + "</a></h2>" +
        '<div class="meta"><span>' + esc(p.stack) + '</span><a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(p.repo) + "</a></div>" +
        '<p class="summary">' + esc(p.summary) + "</p>" + facts +
        '<div class="entry-foot"><div class="tags">' + tags + "</div>" +
        '<a class="button" href="' + esc(url) + '" target="_blank" rel="noopener">' + ICONS.github + " View on GitHub</a></div>" +
        "</div></article>";
    }).join("");
  }

  /* ---------- post pages ---------- */
  function setupPost() {
    if (PAGE !== "post") return;
    var section = body.getAttribute("data-section");
    var file = window.location.pathname.split("/").pop();
    var entry = POSTS.filter(function (p) { return p.section === section && p.file === file; })[0];
    var content = $(".content");

    // meta line
    var words = content ? (content.innerText || "").split(/\s+/).filter(Boolean).length : 0;
    var metaEl = $("#post-meta");
    if (metaEl) {
      metaEl.innerHTML =
        (entry ? "<span>Posted " + fmtDate(entry.date) + "</span>" : "<span>Not yet listed in data.js</span>") +
        (entry && entry.updated && entry.updated !== entry.date ? "<span>Updated " + fmtDate(entry.updated) + "</span>" : "") +
        '<a href="' + sectionHref(section) + '">' + sectionLabel(section) + "</a>" +
        (words ? "<span>" + readTime(words) + "</span>" : "");
    }
    if (entry) document.title = entry.title + " — " + SITE.name;

    // heading ids + anchors + table of contents
    var heads = content ? $all("h2, h3", content) : [];
    var used = {};
    heads.forEach(function (h) {
      var id = h.id || slugify(h.textContent);
      while (used[id]) id += "-x";
      used[id] = true;
      h.id = id;
      var a = document.createElement("a");
      a.className = "anchor"; a.href = "#" + id; a.textContent = "#"; a.setAttribute("aria-hidden", "true");
      h.appendChild(a);
    });
    var toc = $("#toc-widget");
    if (toc) {
      if (!heads.length) { toc.style.display = "none"; }
      else {
        var n2 = 0, n3 = 0;
        var items = heads.map(function (h) {
          var text = h.firstChild ? h.firstChild.textContent : h.textContent;
          if (h.tagName === "H2") { n2++; n3 = 0; return '<li><a href="#' + h.id + '"><span class="num">' + n2 + "</span>" + esc(text) + "</a></li>"; }
          n3++; return '<li class="sub"><a href="#' + h.id + '"><span class="num">' + n2 + "." + n3 + "</span>" + esc(text) + "</a></li>";
        }).join("");
        toc.className = "card toc";
        toc.innerHTML = '<div class="card-content"><h3 class="widget-title">Contents</h3><ol>' + items + "</ol></div>";
        if ("IntersectionObserver" in window) {
          var links = $all("a", toc);
          var io = new IntersectionObserver(function (es) {
            es.forEach(function (e2) {
              if (e2.isIntersecting) links.forEach(function (l) { l.classList.toggle("is-current", l.getAttribute("href") === "#" + e2.target.id); });
            });
          }, { rootMargin: "0px 0px -70% 0px" });
          heads.forEach(function (h) { io.observe(h); });
        }
      }
    }

    // tags + previous / next
    var foot = $("#post-foot");
    if (foot && entry) {
      var siblings = POSTS.filter(function (p) { return p.section === section; });
      var i = siblings.indexOf(entry);
      var newer = siblings[i - 1], older = siblings[i + 1];
      var tags = (entry.tags || []).map(function (t) { return "<span>#" + esc(t) + "</span>"; }).join("");
      var permalink = /^https?:/.test(window.location.protocol) ? window.location.href.split("#")[0] : "";
      var info =
        '<div class="post-info">' +
          '<p class="pi-title">' + esc(entry.title) + "</p>" +
          (permalink ? '<p class="pi-link"><a href="' + esc(permalink) + '">' + esc(permalink) + "</a></p>" : '<p class="pi-link"></p>') +
          '<div class="pi-grid">' +
            "<div><span>Author</span><b>" + esc(SITE.name) + "</b></div>" +
            "<div><span>Posted on</span><b>" + fmtDate(entry.date) + "</b></div>" +
            "<div><span>Updated on</span><b>" + fmtDate(entry.updated || entry.date) + "</b></div>" +
          "</div>" +
        "</div>";
      foot.innerHTML = info +
        (tags ? '<div class="tags" style="margin-bottom:1rem">' + tags + "</div>" : "") +
        '<div class="post-nav">' +
          (older ? '<a href="' + postUrl(older) + '">&larr; ' + esc(older.title) + "</a>" : "<span></span>") +
          (newer ? '<a class="next" href="' + postUrl(newer) + '">' + esc(newer.title) + " &rarr;</a>" : "<span></span>") +
        "</div>";
    }

    // maths and code
    if (window.renderMathInElement && content) {
      window.renderMathInElement(content, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
    if (window.hljs) $all("pre code").forEach(function (b) { window.hljs.highlightElement(b); });
    addLineNumbers();
    setupViz();
  }

  // line numbers in a gutter beside each code block (skip blocks marked .no-lines)
  function addLineNumbers() {
    $all(".content pre").forEach(function (pre) {
      if (pre.classList.contains("no-lines") || pre.parentNode.classList.contains("code-wrap")) return;
      var text = (pre.textContent || "").replace(/\n$/, "");
      var n = text.split("\n").length;
      var nums = [];
      for (var i = 1; i <= n; i++) nums.push(i);
      var wrap = document.createElement("div");
      wrap.className = "code-wrap";
      var gutter = document.createElement("pre");
      gutter.className = "gutter";
      gutter.setAttribute("aria-hidden", "true");
      gutter.textContent = nums.join("\n");
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(gutter);
      wrap.appendChild(pre);
    });
  }

  // hover tooltips on charts: nearest point within reach, or any element with data-tip
  function setupViz() {
    $all(".viz").forEach(function (fig) {
      var svg = $("svg", fig);
      if (!svg) return;
      var tip = document.createElement("div");
      tip.className = "viz-tip";
      tip.setAttribute("role", "status");
      fig.appendChild(tip);
      var pts = $all(".pts circle", svg);
      var hot = null;
      function show(text, x, y) {
        var fr = fig.getBoundingClientRect();
        tip.textContent = text;
        tip.style.left = (x - fr.left + fig.scrollLeft) + "px";
        tip.style.top = (y - fr.top) + "px";
        tip.classList.add("is-on");
      }
      function clear() {
        tip.classList.remove("is-on");
        if (hot) { hot.classList.remove("is-hot"); hot = null; }
      }
      svg.addEventListener("mousemove", function (e) {
        var direct = e.target.closest && e.target.closest("[data-tip]:not(.pts circle)");
        if (direct) {
          if (hot) { hot.classList.remove("is-hot"); hot = null; }
          show(direct.getAttribute("data-tip"), e.clientX, e.clientY);
          return;
        }
        var best = null, bestD = 14 * 14;
        pts.forEach(function (c) {
          var r = c.getBoundingClientRect();
          var dx = r.left + r.width / 2 - e.clientX, dy = r.top + r.height / 2 - e.clientY;
          var d = dx * dx + dy * dy;
          if (d < bestD) { bestD = d; best = c; }
        });
        if (!best) { clear(); return; }
        if (hot !== best) { if (hot) hot.classList.remove("is-hot"); hot = best; hot.classList.add("is-hot"); }
        var br = best.getBoundingClientRect();
        show(best.getAttribute("data-tip"), br.left + br.width / 2, br.top);
      });
      svg.addEventListener("mouseleave", clear);
    });
  }

  /* ---------- go ---------- */
  renderHeader();
  updateThemeUI(effectiveTheme());
  renderProfile();
  renderFooter();
  renderPostList();
  renderProjects();
  setupPost();

  if (window.location.hash) {
    var target = document.getElementById(window.location.hash.slice(1));
    if (target) setTimeout(function () { target.scrollIntoView(); }, 0);
  }
})();
