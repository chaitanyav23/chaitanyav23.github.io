# Chaitanya Vishnoi — Personal Portfolio Website

Production-quality static personal portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

- **Primary production target:** `https://home.iitk.ac.in/~chaitanyav23/` (IIT Kanpur personal homepage hosting)
- **Alternative target:** `https://chaitanyav23.github.io` (GitHub Pages user site)

---

## Local Development

Requires Node.js `>= 22`.

All scripts run through local Node launchers (`scripts/run-next.mjs`, `scripts/run-tool.mjs`) rather than Windows `.cmd` shims so paths containing `^` work reliably.

```sh
npm install
npm run dev          # Local dev at http://localhost:3000 (root prefix)
npm run dev:iitk     # Local dev with /~chaitanyav23 prefix
npm run typecheck    # TypeScript strict check
npm run lint         # ESLint check
npm run build:all    # Export both IITK (out/) and GitHub Pages (out-ghpages/)
npm run verify       # Verify routes, links, URL prefixes, bundle size, privacy
npm run preview:iitk     # Serve out/ locally at http://127.0.0.1:4173/~chaitanyav23/
npm run preview:ghpages  # Serve out-ghpages/ locally at http://127.0.0.1:4174/
```

---

## Dual Static Export Configuration

A single codebase builds cleanly for both hosting destinations using environment-based configuration (`next.config.mjs`, `scripts/build-target.mjs`, `src/lib/paths.ts`):

| Target | Command | `basePath` | Output Directory | Canonical URL |
|---|---|---|---|---|
| **IIT Kanpur (primary)** | `npm run build:iitk` | `/~chaitanyav23` | `out/` | `https://home.iitk.ac.in/~chaitanyav23/` |
| **GitHub Pages (alt.)** | `npm run build:ghpages` | `/` | `out-ghpages/` | `https://chaitanyav23.github.io/` |

Every local image, diagram, icon, and stylesheet uses the active prefix automatically. Target-specific `robots.txt` and `sitemap.xml` are generated into each export root.

---

## Deployment Guides (Manual — Do Not Run Until Approved)

### 1. Primary Target — IIT Kanpur Personal Homepage

1. Confirm with IITK Computer Centre that your homepage directory is activated (see `https://home.iitk.ac.in/hosting/`).
2. Build locally:
   ```sh
   npm run build:iitk
   npm run verify
   ```
3. Upload the **contents** of `out/` (not the `out/` folder itself, and **never** `.preservation/` or `node_modules/`) via SFTP to:
   - Host: `webhome.cc.iitk.ac.in`
   - Protocol: `SFTP`, Port: `22`
   - Destination: `/www/chaitanyav23/www`
   - Example command (prompts interactively; never store passwords):
     ```sh
     sftp -P 22 chaitanyav23@webhome.cc.iitk.ac.in
     cd /www/chaitanyav23/www
     put -r out/* .
     ```
4. Verify `index.html`, `_next/`, `diagrams/`, `images/`, `projects/`, `research/`, `experience/`, `about/`, and `contact/` load cleanly at `https://home.iitk.ac.in/~chaitanyav23/`.

### 2. Alternative Target — GitHub Pages (`chaitanyav23.github.io`)

1. Build locally:
   ```sh
   npm run build:ghpages
   npm run verify
   ```
2. Publish the **contents** of `out-ghpages/` (including `.nojekyll`) to the `main` or `gh-pages` branch of `chaitanyav23/chaitanyav23.github.io` once approved.

---

## Local Preservation Archive

The prior Astro 7 site is preserved locally at `.preservation/astro-v1/` (with SHA-256 verification manifest `.preservation/astro-v1-manifest.json`). `.preservation/` is gitignored and excluded from TypeScript, Tailwind, ESLint, Next.js builds, and static exports. Do not push or publish it.

## Adding Optional Assets Later

- **Résumé PDF:** Place an approved PDF inside `public/documents/` and wire a download button in `src/components/navigation/Navbar.tsx` and `src/components/contact/ContactSection.tsx`.
- **Photography / Gallery:** Place approved photographs inside `public/images/` and replace the three labeled placeholders in `src/components/about/AboutSection.tsx`.
