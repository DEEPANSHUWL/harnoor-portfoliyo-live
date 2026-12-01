# Harnoor Singh — Videographer Portfolio

A cinematic, single-page portfolio built with **Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion and Lucide icons**.
All 20 videos stream directly from Harnoor's public Google Drive folder, so the repo stays tiny and nothing needs re-uploading.

## Sections
- **Hero** — name, role, animated film-strip wall of real video frames, CTAs
- **Work** — filterable grid (Brand Ads, Events, Sports, Cinematic, Music & Film, Behind the Edit) with an in-page video lightbox (keyboard ← → Esc), custom "PLAY" cursor on desktop
- **About** — bio + live "projects by format" breakdown computed from the data
- **Services + process**
- **Contact** — your links + an enquiry form that opens WhatsApp or email (appears once you add a phone or email)

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit content
| What | Where |
|---|---|
| Email, WhatsApp, Instagram, YouTube, LinkedIn, site URL | `src/data/site.ts` |
| Video titles, descriptions, categories, featured flag | `src/data/works.ts` |
| Colours & fonts | `src/app/globals.css` (`@theme`) |

Empty contact fields are hidden automatically — nothing placeholder ever shows on the live site.

### Adding a new video
1. Upload it to the Drive folder and make sure sharing is **"Anyone with the link – Viewer"**.
2. Copy its id from the share link: `https://drive.google.com/file/d/<THIS_PART>/view`.
3. Add an entry to `works` in `src/data/works.ts` (`ratio: "9:16"` for reels, `"16:9"` for widescreen).

## Deploy to Vercel
1. Push this folder to a new GitHub repo:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<you>/harnoor-portfolio.git
   git push -u origin main
   ```
2. Go to **vercel.com → Add New → Project**, import the repo, keep the defaults (framework: Next.js) and click **Deploy**.
3. After it's live, put the real URL in `site.url` (`src/data/site.ts`) and push again — that fixes SEO/OG links.

The site is a static export (`output: "export"`), so `npm run build` also produces an `out/` folder you can host anywhere (Netlify, GitHub Pages, Cloudflare Pages).

## Notes
- Thumbnails and players load from Google Drive. If a video ever shows "no access", re-check that file's sharing setting.
- `docs/ASSET_INDEX.md` lists every source file and where it is used.
