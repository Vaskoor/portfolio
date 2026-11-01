# Deploying bhaskarkaphle.com.np to GitHub Pages

This portfolio is a Next.js 16 app that builds to a **static site** for GitHub
Pages and is served from the custom apex domain **bhaskarkaphle.com.np**.

## One-time setup

### 1. Push the repository to GitHub

Create a new repository (e.g. `Vaskoor/portfolio`) and push:

```bash
git remote add origin git@github.com:Vaskoor/portfolio.git
git push -u origin main
```

### 2. Enable GitHub Pages (Actions source)

In the repo: **Settings → Pages → Build and deployment → Source = "GitHub Actions"**.

### 3. Grant workflow write permission

**Settings → Actions → General → Workflow permissions = "Read and write"**,
then re-run the workflow.

### 4. Add the custom domain

**Settings → Pages → Custom domain → `bhaskarkaphle.com.np`** → **Save** →
tick **"Enforce HTTPS"**.

The bundled `public/CNAME` file (containing `bhaskarkaphle.com.np`) keeps the
custom domain sticky across every deploy.

### 5. Point the domain at GitHub Pages (register.com.np)

At https://register.com.np/userdomain/626778/edit, set the nameservers to your
DNS provider (e.g. Cloudflare, or GitHub's recommended setup), then add:

| Type    | Host | Value                       | Notes                         |
|---------|------|-----------------------------|-------------------------------|
| A       | @    | 185.199.108.153             | GitHub Pages IP               |
| A       | @    | 185.199.109.153             | GitHub Pages IP               |
| A       | @    | 185.199.110.153             | GitHub Pages IP               |
| A       | @    | 185.199.111.153             | GitHub Pages IP               |
| CNAME   | www  | `<user>.github.io.`         | Redirects www → apex          |

If you keep the register.com.np nameservers as `ns1.hosting.net.np` /
`ns2.hosting.net.np`, ask the hosting provider to add the A records above for
the apex domain `bhaskarkaphle.com.np`.

> GitHub's official IPs: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

### 6. Verify

After DNS propagates (minutes → ~1 hour), visiting
`https://bhaskarkaphle.com.np` should load the portfolio. Check the Pages
deploy log in the **Actions** tab if needed.

## How the build works

| Mode              | Command               | Output          | API routes | Use case                |
|-------------------|-----------------------|-----------------|------------|-------------------------|
| Dev / dynamic     | `bun run dev`         | `.next/`        | ✅ enabled  | Local dev, Vercel, etc. |
| GitHub Pages      | `bun run build:pages` | `out/` (static) | ❌ pruned   | Static hosting          |

`build:pages` sets `GITHUB_PAGES=1`, which flips `next.config.ts` to
`output: "export"`, prunes `src/app/api` (API routes can't exist in a static
export), and writes a fully static site to `out/`.

### Graceful fallbacks on the static host

- **GitHub stats** — the About section fetches `/api/github`; on the static host
  that 404s and the UI falls back to the curated project list in
  `src/lib/portfolio/data.ts` (all 30 projects, accurate descriptions).
- **Contact form** — on the static host, `/api/contact` 404s and the form
  falls back to opening a prefilled `mailto:` to `hello@bhaskarkaphle.com.np`.

## Local development

```bash
bun install
bun run dev        # http://localhost:3000
bun run lint       # ESLint
```

## Tech stack

- Next.js 16 (App Router) · TypeScript 5 · Tailwind CSS 4 · shadcn/ui
- Framer Motion (parallax + reveals) · Playfair Display + Geist fonts
- Prisma + SQLite (dynamic mode contact-form persistence)
- Deployed via GitHub Actions → GitHub Pages → `bhaskarkaphle.com.np`
