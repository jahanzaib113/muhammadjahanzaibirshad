# Jahanzaib.dev — Portfolio

Personal portfolio of **MUHAMMAD JAHANZAIB IRSHAD**, Full Stack Developer (Karachi, Pakistan).
Built with Next.js 15 (App Router), React 19 and Framer Motion. Plain CSS with variables, no heavy 3D libraries.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000  (development: uses Turbopack, still slower than the real site)
npm run build      # production build
npm start          # serve the production build
```

Requires Node.js 18.18 or newer (20+ recommended).

**Speed note:** `npm run dev` is development mode. It compiles each page the first time you open it (a few seconds), and runs extra checks, so it always feels slower. To see the real speed visitors get, run `npm run build` then `npm start`, or deploy to Vercel.

## Where to edit things

All content lives in `config/`. You should never need to touch components to update your details.

| File | What it controls |
|---|---|
| `config/site.js` | Name, title, typing-animation titles, email, phone, WhatsApp, GitHub, LinkedIn, hero intro, About text, photo paths, SEO title/description, **education**, experience / certifications |
| `config/projects.js` | The projects: name, category, screenshot, order |
| `config/skills.js` | Skills, brand colours, and `fill` (how much of each small ring is coloured; never shown as a number) |
| `config/services.js` | Service cards |
| `config/theme.js` | The 12 luxury colours + the default purple/cyan theme |

### Add your CV
1. Save your CV as `public/resume/jahanzaib-cv.pdf`.
2. Rebuild / redeploy.

While the file is missing, every CV button reads **"Request my CV"** and opens the contact form with the subject filled in, so nothing links to a file that doesn't exist. Once the PDF exists, the buttons become **"Download CV"** and a **"Preview CV"** button appears in the About section.

### Projects gallery (4 websites)
Everything is in `config/projects.js`. Each entry has `slug`, `name`, `category`, `image`, `width`, `height`.

- **Rename a project:** change `name`. The current names are working titles taken from each screenshot's branding; replace them with your exact names.
- **Change a category:** edit `category` (Frontend, Backend, Full Stack, E-commerce …).
- **Reorder:** move entries up or down in the list.
- **Replace a screenshot:** put the image in `public/images/projects/`, set `image` to its path, and set `width`/`height` to its real pixel size. Thumbnails use a 16:7 frame that matches desktop screenshots; the lightbox always shows the whole image.
- **Live and GitHub links** are not shown yet, as requested. Add `liveUrl` / `githubUrl` fields later if you want them.

### Likes
Each card has a heart. A visitor can like or unlike each project, and the choice is saved in **their own browser** (localStorage, key `jz-project-likes`). So:
- the same browser can't like a project twice, and the like survives reloads;
- the number shown is **this browser's** like (0 or 1), not a shared total. Another visitor, or the same person on another device, starts at 0;
- no fake global counts are shown.

**Shared totals later:** set `NEXT_PUBLIC_LIKES_ENDPOINT` to an API that answers `GET` with `{ "slug": number }` and accepts `POST { slug, liked }`. A Vercel KV / Upstash Redis or Supabase function is enough. The cards then show global totals automatically. See `lib/likes.js`.

### Education
`config/site.js` → `education`. Only verified details are filled in (Intermediate (12th Class), Completed, Pakistan). Fill `institution`, `board`, `year` or `result` to show them; empty fields stay hidden.

## Contact form

The form posts to `app/api/contact/route.js`.

- **With email delivery configured:** messages are sent through [Resend](https://resend.com) (free tier) and the visitor sees "Message sent".
- **Without it:** the form opens the visitor's email app with the message filled in, addressed to you. It never shows a fake success message.

To turn on real delivery, set these environment variables (see `.env.example`). Locally they go in `.env.local`; on Vercel, under Project → Settings → Environment Variables:

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | Your Resend API key |
| `CONTACT_TO_EMAIL` | `mjahanzaibirshad11@gmail.com` |
| `CONTACT_FROM_EMAIL` | `Portfolio <onboarding@resend.dev>` for testing; an address on your own verified domain for production |
| `NEXT_PUBLIC_SITE_URL` | Your live URL, used in SEO and Open Graph tags |

Note: with `onboarding@resend.dev`, Resend only delivers to the email address of your own Resend account. Use the same Gmail there, or verify a domain.

## Lamp and theme system

- **Lamp button (navbar) or the hanging studio light (hero):** each click moves to the next of the 16 colours in a fixed order. It starts with Forest Green and returns to Forest Green after White. The spotlight beam, halo, rim light on the portrait and every accent on the site change together,.
- **Power switch next to the lamp:** turns the spotlight off and on. Text stays fully readable when it's off, and turning it back on restores the current colour.
- **Palette button:** pick any of the 16 colours directly (swatches only, no names shown), or return to the default purple and cyan.
- **White** (last swatch) switches the whole site to light mode: white background, dark text, same layout and animations. Choosing any other colour returns to the dark site. Light-mode colours are at the end of `app/globals.css`. The lamp continues from whatever colour is selected.
- Colour and lamp state are saved in `localStorage` and applied before first paint, so there's no colour flash on reload.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository. Vercel detects Next.js automatically, so no settings are needed.
3. Optionally add the environment variables above.
4. Deploy. Then set `NEXT_PUBLIC_SITE_URL` to the final URL and redeploy so the SEO and social-preview links are correct.

## Project structure

```
app/
  layout.js            fonts (app/fonts, preloaded), SEO metadata, theme boot script, JSON-LD
  page.js              page composition
  globals.css          all styles (theme variables at the top)
  not-found.js         404 page
  opengraph-image.js   generated social preview image
  icon.svg, robots.js, sitemap.js
  api/contact/route.js contact form endpoint
components/
  ThemeProvider.js     colour index, lamp state, localStorage
  layout/              Navbar, Footer
  sections/            Hero, About (+ AboutTabs), Projects (+ ProjectLightbox), Journey, Services, Contact
  animations/          Reveal / TextReveal, Typewriter, useTilt
  effects/Effects.js   Loader, ScrollProgress, BackToTop, Cursor, Particles
  sections/AboutTabs.js, sections/ProjectLightbox.js
  effects/ClientEffects.js  lazy-loads cursor, particles, back-to-top
  ui/                  Lamp, ThemePicker, ColorToast, CvButton, LikeButton, Icons
lib/likes.js           like storage (localStorage, backend-ready)
config/                site, theme, projects, skills, services
lib/color.js           turns each base colour into readable accent and spotlight tones
public/images, public/resume
```

## Accessibility and performance

- `prefers-reduced-motion` is respected: the loader, typing, particles, tilt and floating motion are disabled or reduced.
- The custom cursor appears only on desktop with a fine pointer.
- There's a skip link, visible keyboard focus, labelled icon buttons, Escape closes menus and modals, and project cards open with the keyboard.
- Hero text animates in with CSS, so it appears on first paint without waiting for JavaScript. There's no intro loading screen.
- Fonts are self-hosted Latin subsets, preloaded with metric-matched fallbacks (no layout shift).
- All images are WebP, served through `next/image` (AVIF/WebP, responsive sizes). The hero photo is prioritised; everything else lazy-loads.
- Cursor, particles and back-to-top load in a separate chunk once the browser is idle. The project lightbox loads only when opened.
- Particles run at 30 fps, only while the hero is visible, and are off for reduced motion or data-saver. The cursor loop sleeps when idle.
- Skill rings animate with CSS transitions (no per-frame JavaScript).
- Framer Motion is loaded with `LazyMotion`: its animation engine downloads after first paint.
- Below-the-fold sections use `content-visibility: auto`, so the browser skips rendering them until you scroll near.
- Lighter blur effects; particles are skipped on low-end devices.
