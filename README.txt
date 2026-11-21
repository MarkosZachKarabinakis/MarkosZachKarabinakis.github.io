MARKOS KARABINAKIS — PERSONAL SITE
==================================

Static HTML, CSS and JavaScript. No build step, no install. Works offline:
fonts, maths rendering and code highlighting are bundled in assets/.

Open index.html in a browser to view it.


PAGES
-----
index.html         Home
curriculum.html    Curriculum Vitae
blog.html          Blog — project notes, work-inspired posts, personal topics
articles.html      Articles — academic posts
projects.html      Projects — public GitHub projects


THE ONE FILE YOU EDIT: assets/js/data.js
---------------------------------------
- SITE      name, fields under your name, location, avatar, links, navbar items
- POSTS     one entry per blog post or article (Blog/Articles pages, search, post meta)
- PROJECTS  the Projects page, in the order listed

Navbar, profile card, footer and search are generated from it, so a change there
shows on every page.


ADDING A POST
-------------
1. Copy blog/_template.html (or articles/_template.html for an article).
   Rename the copy, e.g. blog/synqline-deployment.html
2. Replace the title and the text inside <div class="content">.
   Every h2 / h3 heading appears automatically in the Contents box in the sidebar.
   Maths: $inline$ and $$display$$. Code: <pre><code class="language-python">…</code></pre>
3. Add an entry to POSTS in assets/js/data.js:

     {
       section: "blog",                    // or "article"
       file: "synqline-deployment.html",
       title: "Deploying SYNQline to Clients",
       subtitle: "One line shown in the listing",
       date: "2026-11-20",
       tags: ["Airflow", "Docker"],
       words: 1500                         // optional, for the read-time estimate
     },

The listing, pagination (10 per page), date line, tags and previous/next links
come from that entry. Files starting with _ are templates and are never listed.


WRITING ARTICLES — maths, code, graphs, tables
---------------------------------------------
articles/_template.html shows the basic pieces. Everything below can be pasted
into a post.

Maths (KaTeX)
  Inline:   $\mathbf{w}^\top \Sigma \mathbf{w}$
  Display:  <p>$$ ... $$</p>
  Multi-line derivations: $$\begin{aligned} a &amp;= b \\ &amp;= c \end{aligned}$$
  In HTML, write & as &amp; (as in the example).

Code with a filename caption and line numbers
  <figure class="code-figure">
    <figcaption>pca.py</figcaption>
    <pre><code class="language-python">...</code></pre>
  </figure>
  Line numbers are added automatically. For program output, use
  <pre class="output no-lines"><code class="nohighlight">...</code></pre>
  Escape < > & inside code as &lt; &gt; &amp;.

Graphs
  1. Simple: save a plot from matplotlib as SVG or PNG into articles/img/ and use
       <figure class="figure"><img src="img/plot.svg" alt="..."><figcaption>...</figcaption></figure>
  2. Interactive: an inline SVG inside <figure class="viz"> gets hover tooltips
     (any element with a data-tip attribute) and light/dark colours from the CSS.

Tables: plain <table> with <thead> and <tbody>; they scroll sideways on phones.
References: an <h2>References</h2> section with a list, as in the example.
The box at the end of each post (title, author, dates) and the tags come from the
post's entry in data.js.


IMAGES
------
assets/img/avatar.jpg   profile photo in the sidebar (square; shown as a circle)
assets/img/photo.jpg    large photo on the home page
assets/img/logo.svg     the doodle rocket as a standalone file
assets/img/favicon.svg  browser tab icon (a bolder version of the rocket)

The navbar and footer draw the rocket directly (MARK in assets/js/site.js) so its
outline follows the light/dark toggle: dark lines on the light theme, light lines on
the dark one. The colours of the fills are fixed.

To change a photo, replace the file and keep its name.
If you change the favicon, raise the ?v= number on the icon link in each page
(currently ?v=2), or browsers keep showing the old one from their cache.


DARK MODE AND SEARCH
--------------------
The moon icon toggles dark mode; the site otherwise follows the system setting.
Search (magnifier icon, or press / or Ctrl+K) covers pages, posts and projects.


PUTTING IT ONLINE — GitHub Pages
--------------------------------
1. On GitHub: New repository, named exactly  MarkosZachKarabinakis.github.io
   Public. Leave "Add README" off, so the first push doesn't conflict.
2. From inside this folder:

     git init -b main
     git add .
     git commit -m "Initial site"
     git remote add origin https://github.com/MarkosZachKarabinakis/MarkosZachKarabinakis.github.io.git
     git push -u origin main

3. Repository Settings > Pages > Build and deployment:
   Source "Deploy from a branch", branch "main", folder "/ (root)", Save.
4. Live at https://markoszachkarabinakis.github.io within about 10 minutes.

Updating: edit files, then  git add . && git commit -m "..." && git push
Every push redeploys automatically.

The empty .nojekyll file at the root tells GitHub Pages to serve the files as they
are, without running its Jekyll processor. Keep it.
