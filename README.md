# ccweb — Academic Digital Library & Lab Workbench

A clean, editorial Academic Digital Library and interactive Data Science workbench built with **React + Vite + Tailwind CSS + Pyodide**.

Created using the read-only academic data from [dslab](https://poojithachowdarykotapati-beep.github.io/dslab/) (Kotapati Poojitha, B.Tech CSE – Data Science, Mohan Babu University), without modifying the original `dslab` repository.

## Features

- **Editorial Light & Obsidian Dark Themes** — Calm, high-contrast academic design with `Instrument Serif`, `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono`.
- **Global Command Search (`Ctrl+K`)** — Instant search across modules, experiments, all 46 sub-labs, tools, projects, hackathons, skills, certifications, and career paths.
- **Curriculum Modules (5 Units)** — Syllabus breakdown, learning outcomes, copyable syllabus text, inline lecture note PDF viewers, 3D Flipbooks, and linked lab practicals.
- **Interactive Lab Workbench (10 Experiments / 46 Sub-Labs)** — Run Python 3.12 code directly in the browser via **Pyodide WebAssembly** with NumPy, Pandas, Matplotlib plot rendering, custom CSV upload, optional `pip` install, downloadable `.py` scripts, PDF lab records, and persistent completion tracking.
- **Tools & SQL Studio** — Python toolchain directory, in-browser **SQLite3** query editor with preloaded tables & preset queries, and a searchable Dataset Explorer.
- **Portfolio Sections** — Projects, Hackathons (with case-study modals), Skills Matrix, Certifications (10 real PDF/JPG credentials with inline preview), and Careers (Internships & Target Job Roles).
- **Profile & Printable ATS CV** — Toggle between an editorial profile and a print-ready ATS resume (`Print / Save PDF`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build & GitHub Pages

```bash
npm run build
```

Includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and deploys `./dist` to GitHub Pages on push to `main`.
