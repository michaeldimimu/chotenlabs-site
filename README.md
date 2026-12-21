# ChotenLabs website

Astro + React + Tailwind CSS. Static site, deployed on Cloudflare Pages.

- **Pages:** home (`/`), Crest case study (`/work/crest`), privacy (`/privacy`), 404
- **React:** the site is static HTML, so it loads fast on slow connections. React is installed and ready for when you need an interactive piece (add it as an island with `client:load`).

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) version 22 or newer.

```bash
cd chotenlabs-site
npm install
npm run dev              # opens at http://localhost:4321
```

`npm run build` makes the production site in `dist/`. `npm run preview` serves that build locally.

## 2. The checklist button (WhatsApp)

"Send me the checklist" opens WhatsApp with "Hi Michael, please send me the 10 jobs checklist." already typed. There is no form, no key and nothing to set up.

To reply instantly, even at night, use the **WhatsApp Business app**: *Tools > Quick replies*, make a shortcut such as `/checklist` that sends the checklist link. Save new numbers as contacts or log them in a sheet. Change the message in `src/data/site.ts` (`CHECKLIST_MESSAGE`).

## 3. Things to change before you launch

| What | Where |
| --- | --- |
| Your real domain | `astro.config.mjs` (`site`) and `public/robots.txt` |
| WhatsApp number, messages, Calendly link, hero video | `src/data/site.ts` |
| Hero video | Put the file in `public/`, set `video.src` (and `poster`) in `src/data/site.ts`. Until then a grey "Video coming soon" card shows. |
| Case study numbers, quote, survey | `src/data/crest.ts` |
| Page copy | `src/pages/index.astro` and `src/pages/work/crest.astro` |
| Colors, type scale, spacing | `src/styles/global.css` (the `@theme` block) |
| Social preview image | `public/og.png` (1200x630, already included) |

## 4. Put it on GitHub

```bash
git init
git add .
git commit -m "ChotenLabs website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/chotenlabs-site.git
git push -u origin main
```

(Create an empty repo on GitHub first.)

## 5. Deploy on Cloudflare Pages

1. Cloudflare dashboard > **Workers & Pages** > **Create** > **Pages** > **Connect to Git**, and pick the repo.
2. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable `NODE_VERSION` = `22`
3. Click **Save and Deploy**. Every push to `main` redeploys.
4. **Custom domain:** in the Pages project, **Custom domains** > add your domain and follow the DNS steps. Then update `site` in `astro.config.mjs` and push.

## Notes

- **Privacy page** is a plain-language draft. Have your lawyer check it (it covers Nigeria's data protection law).
- **Booking buttons** open WhatsApp with a message already typed. A second link opens Calendly.
- **Phones** cross-fade with CSS only (no JavaScript). They pause on hover and stay still for people who set "reduce motion".
- **Add a page** by creating a file in `src/pages/`, for example `src/pages/work/new-client.astro`.
- Want traffic numbers? Turn on **Web Analytics** in Cloudflare. It needs no cookie banner.
