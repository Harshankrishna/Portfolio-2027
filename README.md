# Harshan — Portfolio (Next.js + Admin)

The portfolio's original design, now managed from an admin panel at **`/admin`**.

## What you can manage in `/admin`

| Area | What you can do |
|---|---|
| **Dashboard** | Page views per day, case-study card clicks, live-site clicks, password unlocks (and wrong attempts), resume / email / LinkedIn / Behance clicks |
| **Projects & case studies** | Add, edit, delete and reorder projects; show or hide them on Home; set *Published / Coming soon / Draft*; add a **live site link** |
| **Case study page builder** | Edit text directly on the real design, click images or videos to replace them, add sections from ready-made blocks, reorder, duplicate or delete sections, preview on desktop, tablet and mobile, or edit the HTML |
| **Password** | Set, change or remove a case study's password. It is checked on the server, and the content is never sent to the browser until it's unlocked |
| **Pages** | Home (hero, 3D scene link, floating cards, marquee, What I Do, skills), Work, Showcase items, About (experience, certifications) |
| **Settings** | Logo text, resume link, email, social links, footer text, password-popup text |

## Deploy on Vercel

1. Push this folder to GitHub and **import it in Vercel** (it detects Next.js automatically).
2. **Settings → Environment Variables**, add:
   - `ADMIN_PASSWORD`: your admin login password
   - `AUTH_SECRET`: a long random string. Generate one with
     `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
3. **Storage → Create → Upstash for Redis** (free tier is fine) → connect it to the project.
   This stores your content and click counts. (`KV_REST_API_URL` and `KV_REST_API_TOKEN` are added for you.)
4. **Storage → Create → Blob** → connect it to the project. This stores images and videos you upload.
5. **Redeploy**, then open `https://your-site.vercel.app/admin`.

Until Redis is connected, the site still works and shows the original content, but the admin panel can't save changes (it shows a warning).

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000, admin at /admin (password: "admin" unless ADMIN_PASSWORD is set)
```

Locally, changes are saved to `data/local-db.json` and uploads go to `public/uploads/` (both git-ignored).
To use your live data locally, copy the Vercel environment variables into `.env.local`.

## Speed

- Styles are compiled at build time (Tailwind), fonts are self-hosted, and Home/Work/Showcase/About are served from cache. They refresh the moment you save in the admin.
- Images are served at the size they're shown, as AVIF/WebP, through Vercel's image CDN.
- Videos only download and play when they scroll into view, and the 3D scene loads after the page.
- **Adding big images to `public/Assets`?** Run `npm run optimize:images` before deploying. It compresses them and keeps the originals in `_originals/` (not deployed).
  Images uploaded through the admin are resized automatically on cards and pages. Inside case-study content they're used as uploaded, so prefer WebP/JPG under ~500 KB there.

## How it's organised

- `app/`: pages (`/`, `/work`, `/work/[slug]`, `/showcase`, `/about`), admin panel (`/admin`) and API routes
- `components/site/`: the public design (nav, footer, cards, password popup)
- `components/admin/`: the admin panel (forms, case-study builder, section blocks)
- `lib/`: database, auth, analytics
- `data/seed.json`: the original content. Anything you haven't edited yet comes from here
- `public/Assets/`: your original images and videos
- `_legacy/`: the old static HTML files, kept for reference only (not deployed; safe to delete)

Old links such as `/ragworks.html` or `/works.html` redirect to the new URLs automatically.
