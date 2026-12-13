# bioinfo.si

Open bioinformatics learning hub, workflow framework guides, field trends, and hands-on tutorials with Google Colab notebooks — built to run at **\$0 infrastructure cost** and scale cleanly with future sponsorships and digital kits.

## Architecture (Free Tier)

- **Site Framework:** [Astro](https://astro.build/) + [Starlight](https://starlight.astro.build/) + [`starlight-blog`](https://starlight-blog-docs.vercel.app/)
- **Interactive Notebooks:** Self-contained `.ipynb` notebooks in `public/notebooks/` embedded directly inside tutorials via `<ColabButton />` (zero hosted compute cost)
- **Hosting & CI/CD:** **Netlify Free** (`netlify.toml`) connected to `https://github.com/BunnyBoss/bioinfo` (plus GitHub build check in `.github/workflows/ci.yml` and optional Cloudflare backup in `wrangler.jsonc`)
- **Domain DNS:** **Hostinger** (`bioinfo.si`) pointing to Netlify via external DNS
- **Growth & Monetization Hooks:** Centralized in `src/config/site.ts` (Kit/Substack newsletter, Ko-fi, GitHub Sponsors, Lemon Squeezy, analytics)

---

## Local Development

```bash
npm install
npm run dev      # Starts dev server at http://localhost:4321
npm run build    # Builds static site into ./dist
npm run preview  # Previews production ./dist locally
```

---

## Go-Live Checklist (`bioinfo.si` on Netlify + Hostinger)

### 1. Push to GitHub (`BunnyBoss/bioinfo`)
1. Create a **Public** repository `BunnyBoss/bioinfo` on GitHub (`Public` lets students launch `Open in Google Colab` notebooks directly without repo permission prompts).
2. Push this project to `main`. (`src/config/site.ts` is already set to `owner: 'BunnyBoss'`, `repo: 'bioinfo'`.)

### 2. Connect Repository to Netlify
1. In [app.netlify.com](https://app.netlify.com/) (**Portfolio** team) → **Add new project → Import an existing project → GitHub**.
2. Select **`BunnyBoss/bioinfo`** (`netlify.toml` auto-fills `npm run build`, `dist`, Node `22`, and cache/download headers).
3. Deploy and note your generated `<site-name>.netlify.app` URL.
4. *(Tip for Netlify's 300-credit free tier)*: PR Deploy Previews cost **0 credits**, while each production publish to `main` costs **15 credits** — batch edits on branches/PRs before merging to `main` to preserve bandwidth credits.

### 3. Point `bioinfo.si` in Hostinger DNS to Netlify
1. In Netlify → **Domain management → Production domains**, add `bioinfo.si` (Primary) and `www.bioinfo.si`.
2. In Hostinger **hPanel → Domains → `bioinfo.si` → DNS / Nameservers**:
   - Replace `A @` (`2.57.91.91`) with **`A @` → `75.2.60.5`** (or `CNAME @` → `apex-loadbalancer.netlify.com` if supported without conflicting root records).
   - Replace `CNAME www` (`bioinfo.si`) with **`CNAME www` → `<site-name>.netlify.app`**.
3. Back in Netlify, click **Verify DNS configuration** so Netlify provisions free Let's Encrypt HTTPS automatically.

### 4. Activate Newsletter, Support & Analytics (When Ready)
Edit `src/config/site.ts` to add your **Kit** / **Substack**, **Ko-fi**, **GitHub Sponsors**, or **Lemon Squeezy** links.

---

## Project Structure

```text
├── .github/workflows/
│   ├── ci.yml                     # GitHub Actions build verification
│   └── deploy.yml                 # Optional manual Cloudflare Workers backup
├── public/
│   ├── favicon.svg
│   └── notebooks/                 # Google Colab .ipynb files (also directly downloadable)
├── src/
│   ├── assets/bioinfo-hero.svg
│   ├── components/
│   │   ├── ColabButton.astro      # Google Colab + .ipynb download CTA
│   │   ├── FormatVisualizer.astro # Interactive FASTQ Phred+33 & BED/GFF3 visualizer
│   │   ├── InteractiveRoadmap.astro # Dual-track roadmap with localStorage progress
│   │   ├── LatestTrends.astro     # Dynamic homepage feed for /trends/
│   │   ├── NewsletterCta.astro    # Configured via src/config/site.ts
│   │   ├── SupportBar.astro       # Configured via src/config/site.ts
│   │   └── WorkflowDiagram.astro  # Nextflow vs Snakemake SVG diagrams
│   ├── config/site.ts             # GitHub, newsletter, support & analytics settings
│   ├── content/docs/
│   │   ├── index.mdx              # bioinfo.si landing page
│   │   ├── start-here/            # Interactive roadmap & free setup guide
│   │   ├── basics/                # File formats, CLI/Conda & FASTQ QC tutorial
│   │   ├── frameworks/            # Nextflow, Snakemake, ecosystems & RNA-seq tutorial
│   │   ├── trends/                # Blog posts (/trends/ + /trends/rss.xml)
│   │   └── support.mdx            # Sustainability & sponsorship page
│   ├── content.config.ts
│   └── styles/custom.css
├── astro.config.mjs
├── netlify.toml                   # Netlify build & header configuration
├── package.json
└── wrangler.jsonc                 # Optional Cloudflare Workers backup config
```
