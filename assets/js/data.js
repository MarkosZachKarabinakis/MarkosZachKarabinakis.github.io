/* ==========================================================================
   SITE DATA — the only file you need to edit for routine changes.
   Navbar, profile card, footer, Blog, Articles, Projects and search all read from here.
   ========================================================================== */

window.SITE = {
  name: "Markos Karabinakis",
  brand: "Markos Karabinakis",              // text next to the logo in the navbar
  fields: ["Data Engineering", "Machine Learning", "Computer Engineering"],
  location: "Ioannina, Greece",
  avatar: "assets/img/avatar.jpg",          // square photo, shown as a circle
  logo: "assets/img/logo.svg",             // standalone copy; the navbar/footer rocket is drawn by site.js (MARK)
  github: "https://github.com/MarkosZachKarabinakis",
  linkedin: "https://www.linkedin.com/in/markos-karabinakis-b3283126a/",
  email: "markkarabinakis@gmail.com",
  copyright: "2026",
  nav: [
    { label: "Curriculum", href: "curriculum.html", page: "curriculum" },
    { label: "Blog",       href: "blog.html",       page: "blog" },
    { label: "Articles",   href: "articles.html",   page: "articles" },
    { label: "Projects",   href: "projects.html",   page: "projects" }
  ]
};

/* --------------------------------------------------------------------------
   POSTS — one entry per post, newest anywhere (the site sorts by date).
   section:  "blog"     → listed on Blog,     file lives in blog/
             "article"  → listed on Articles, file lives in articles/
   file:     the post's HTML file name inside that folder
   date:     "YYYY-MM-DD"          updated: optional, same format
   subtitle: one line shown under the title in the listing
   tags:     list of short tags
   words:    optional word count, used for "X minutes read" in the listing

   Example (copy, uncomment, edit):

   {
     section: "article",
     file: "my-first-article.html",
     title: "My First Article",
     subtitle: "One line about what it covers",
     date: "2026-11-20",
     tags: ["Clustering", "Machine Learning"],
     words: 1800
   },
   -------------------------------------------------------------------------- */
window.POSTS = [
  {
    section: "article",
    file: "a-first-look-into-semi-supervised-clustering.html",
    title: "A First Look into Semi-Supervised Clustering",
    subtitle: "Clustering is one of the classic old-school problems in Machine Learning. But how can we guide our algorithm towards a better solution?",
    date: "2026-11-29",
    tags: ["Clustering", "Semi-Supervised Learning", "Machine Learning"],
    words: 819
  }
];

/* --------------------------------------------------------------------------
   PROJECTS — public GitHub projects, shown in this order on the Projects page.
   -------------------------------------------------------------------------- */
window.PROJECTS = [
  {
    title: "case++ Compiler",
    repo: "Casepp-Compiler",
    stack: "Python",
    summary: "A compiler for a purpose-designed language, written solo: lexer, recursive-descent parser, scoped symbol table, intermediate code as quads with backpatching, and a RISC-V assembly backend.",
    facts: [
      "Supports recursion, by-reference parameters and nested functions via static links.",
      "~1,800 lines."
    ],
    tags: ["Compilers", "RISC-V", "Python"]
  },
  {
    title: "Static vs Dynamic Scheduling in MPI",
    repo: "DS-MPI",
    stack: "C · MPI",
    summary: "Two implementations distributing variable-cost work across MPI processes. The dynamic master encodes the completed job index in the message tag, so each result needs one message.",
    facts: [
      "24-run experiment grid across workload sizes and process counts.",
      "Dynamic is faster on small workloads and 27% slower than static at n=250 with 5 processes (285 s vs 225 s)."
    ],
    tags: ["Distributed Systems", "MPI", "C"]
  },
  {
    title: "Concurrent Kiwi Key–Value Store",
    repo: "OS-KiWi-DB",
    stack: "C · pthreads",
    summary: "Extended the Kiwi LSM-tree engine for concurrent reads and writes, with mutex protection across the memtable, SST and compaction paths, and a multi-threaded benchmark harness.",
    facts: [
      "Benchmarked from 5 to 80 threads, up to 800K operations, with Amdahl analysis."
    ],
    tags: ["Operating Systems", "Concurrency", "C"]
  },
  {
    title: "Multi-Client Chat Server",
    repo: "DS-Client-Server-Chat",
    stack: "C · TCP sockets · pthreads",
    summary: "TCP chat server with a dedicated accept thread, one thread per client, a client registry, broadcast, and history replay for clients who join late.",
    facts: [
      "Four tagged releases, each with a change report."
    ],
    tags: ["Networking", "Concurrency", "C"]
  },
  {
    title: "Internship Management Platform",
    repo: "InternshipApp",
    stack: "Java · Spring Boot · Spring Security · JPA · Thymeleaf · MySQL",
    summary: "Web application matching students to internship positions. Role-based dashboards for four user types; matching on skills and location implemented with the Strategy pattern.",
    facts: [
      "8 domain models, 13 test classes across unit, acceptance and integration tests.",
      "Product owner of a 3-person Scrum team over 4 sprints."
    ],
    tags: ["Software Engineering", "Spring Boot", "Java"]
  },
  {
    title: "Neural Network from Scratch",
    repo: "Neural-Network-Scratch-Java",
    stack: "Java · no ML libraries",
    summary: "Multilayer perceptron with configurable depth, injectable activation functions, hand-written backpropagation and mini-batch gradient descent.",
    facts: [],
    tags: ["Machine Learning", "Neural Networks", "Java"]
  },
  {
    title: "K-Means from Scratch",
    repo: "KMeans-Scratch-Java",
    stack: "Java",
    summary: "K-Means clustering with its own distance function and convergence loop, plus a generator for a 1,000-point test dataset.",
    facts: [],
    tags: ["Machine Learning", "Clustering", "Java"]
  },
  {
    title: "Digital Image Processing",
    repo: "Digital-Image-Processing-Project",
    stack: "Python · OpenCV · NumPy · SciPy · scikit-image",
    summary: "Restoration of seven differently distorted images: histogram equalisation and specification, Gaussian and median filtering, denoising.",
    facts: [
      "Results scored with MSE, PSNR and SSIM."
    ],
    tags: ["Image Processing", "Computer Vision", "Python"]
  }
];
