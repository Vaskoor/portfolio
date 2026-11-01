# Bhaskar Kaphle — Portfolio

> The personal portfolio of **Bhaskar Kaphle** — ML/AI & full-stack engineer,
> based in Kathmandu, Nepal. Live at **[bhaskarkaphle.com.np](https://bhaskarkaphle.com.np)**.

A sophisticated, animated single-page portfolio built with Next.js 16, TypeScript,
Tailwind CSS 4, shadcn/ui, and Framer Motion — featuring a parallax Himalayan-mountain
hero, live GitHub stats, a filterable project grid, and a working contact form.

## Sections

- **Hero** — 4-layer SVG mountain parallax, mouse-reactive aurora, animated gradient name
- **About** — live GitHub stats (animated counters), language-mix bar, bio
- **Skills** — 6 capability groups with animated progress bars + scrolling marquee
- **Projects** — 30 projects from [github.com/Vaskoor](https://github.com/Vaskoor), filterable by category
- **Experience** — timeline of practice areas
- **Services** — four engagement modes
- **Contact** — form persisted to SQLite (dynamic mode) / `mailto:` fallback (static)
- **Footer** — sticky, scroll-progress, back-to-top

## Stack

| Layer      | Tech                                                       |
|------------|------------------------------------------------------------|
| Framework  | Next.js 16 (App Router) · TypeScript 5                     |
| Styling    | Tailwind CSS 4 · shadcn/ui (New York) · Framer Motion      |
| Fonts      | Playfair Display (display) · Geist Sans / Mono (body)      |
| Data       | Prisma ORM + SQLite (dynamic) · GitHub API (cached 15 min) |
| Deploy     | GitHub Actions → GitHub Pages → `bhaskarkaphle.com.np`     |

## Develop

```bash
bun install
cp .env.example .env
bun run db:push     # create the SQLite schema
bun run dev         # http://localhost:3000
bun run lint
```

## Deploy to GitHub Pages

See **[DEPLOY.md](./DEPLOY.md)** for the full guide. TL;DR:

```bash
bun run build:pages   # static export → out/
```

The included GitHub Action (`.github/workflows/deploy.yml`) builds and deploys on
every push to `main`. The `public/CNAME` file pins the custom domain.

## Project structure

```
src/
├── app/
│   ├── api/{github,contact,portfolio}/route.ts   # dynamic-mode APIs
│   ├── globals.css                                # design system + parallax utils
│   ├── layout.tsx                                 # metadata, fonts, theme bootstrap
│   └── page.tsx                                   # section composition
├── components/
│   ├── portfolio/                                 # hero, about, skills, projects, …
│   └── ui/                                        # shadcn/ui primitives
└── lib/
    ├── portfolio/{data,github,hooks}.ts           # curated data + GitHub fetcher
    ├── db.ts                                      # Prisma client
    └── utils.ts
prisma/schema.prisma                               # ContactMessage model
public/{favicon,og}.svg · CNAME · .nojekyll · robots.txt · sitemap.xml
.github/workflows/deploy.yml                       # Pages deploy pipeline
```

## License

MIT © Bhaskar Kaphle
