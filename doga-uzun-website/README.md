# Diyetisyen Doğa Uzun: website

A bilingual (Turkish / English) static website built with [Astro](https://astro.build).
35 pages, about 2 KB of JavaScript per page, no trackers or cookies, fonts self-hosted.

## Run it

```powershell
npm install
npm run dev      # http://localhost:4321, live preview while editing
npm run build    # production files in dist/
npm run preview  # serve the built dist/ locally
```

While `npm run dev` is running, anything still missing (phone, WhatsApp, address, photos)
shows as a dashed red **eksik** tag. These tags never appear in the production build.

## Before launch: fill in the missing details

Everything practice-specific lives in **`src/config/site.ts`**:

| Field | What to put there |
|---|---|
| `phone`, `whatsapp` | Clinic phone; WhatsApp number as digits with country code (`905xxxxxxxxx`) |
| `clinic.*` | Clinic name, street, district, Google Maps link and embed URL |
| `hours.tr`, `hours.en` | Opening hours in both languages |
| `formEndpoint` | Where the contact form sends (see below) |
| `images.*` | Photo and logo paths (see below) |

### Photos and logo

- The site uses real photos of Doğa and her clinic, cropped from her Instagram.
  They live in `src/assets/photos/`; alt text and framing are set in `src/data/photos.ts`.
  Originals and crops are in `photo-source/instagram/`.
- They are phone photos, so a proper photo shoot is the biggest remaining upgrade.
  `photo-source/SHOT-LIST.md` lists every shot needed and which file each one replaces.
  To swap a photo, overwrite the file with the same name; optimised AVIF/WebP versions are generated on build.
- Recipe photos: add `image: "/images/recipes/chia.jpg"` (a file in `public/images/recipes/`) to a recipe's front matter.
- The logo is her "DU" monogram, redrawn as a vector in `src/components/Monogram.astro`.

### Online booking

Paste a Calendly or Cal.com scheduling link into `bookingUrl` in `site.ts`.
The contact page then shows a "pick a time" calendar. It loads only when the visitor clicks
(faster page, and nothing goes to the booking provider without their choice).

### Contact form

Appointment requests go through **Netlify Forms**, built into the hosting (`formEndpoint: 'netlify'`
in `src/config/site.ts`). The page contains a hidden form named `on-gorusme` that Netlify detects at
deploy time; the visible form sends its fields to Netlify in the background.
(FormSubmit was tried first and dropped: it timed out and returned server errors.)

**One-time setup in the Netlify dashboard:**
1. **Forms → Enable form detection**, then redeploy (push any commit, or Deploys → Retry).
   The form "on-gorusme" then appears under Forms.
2. **Forms → Submission notifications → Add notification → Email notification**:
   form `on-gorusme`, address **dytdogauzun@gmail.com**. An address outside the Netlify team
   may need to confirm once via an email Netlify sends.
3. Send a test request from the live İletişim page and check the inbox (and the Spam folder).

**What she receives:** subject "Ön görüşme talebi: [client name]" with the fields Ad soyad, email,
Yaş, Telefon, Danışmanlık hedefi, Görüşme tercihi, Not, KVKK onayı (with timestamp), Site dili.
Pressing **Reply** answers the client (the field is named `email` for that reason). Every request is
also stored under **Forms → on-gorusme** in Netlify; delete them there once handled (the KVKK notice says so).

Spam: Netlify's Akismet filter plus a hidden honeypot (`bot-field`). If sending fails, visitors keep what
they typed and see "try again" plus Instagram and email. To use Formspree instead, paste a
`https://formspree.io/f/...` endpoint into `formEndpoint`.

## Conversion features (from research on top practice sites)

- **"Nereden başlamalıyım?" guide** (`src/components/FitGuide.astro`, home page): three questions →
  recommended service + tailored notes → booking link that pre-fills the contact form
  (`?konu=`, `?nerede=`, `?tahlil=`). Answers never leave the browser.
- **First-session prep** (`src/components/Prep.astro`, on home, services and contact pages):
  what to bring, plus measurement and online-session tips.
- **Mobile booking bar** (`src/components/MobileBar.astro`): phones only, appears after the first
  screen, hidden on the contact page. Uses WhatsApp when set in `site.ts`, otherwise an Instagram DM.
- **Booking buttons** come from `src/lib/cta.ts`: "Ön görüşme iste" by default, switching to
  "Uygun saatleri gör" automatically once `bookingUrl` is set.

### Compliance note

Client testimonials were removed: Turkish health-advertising rules count promotional use of client
reviews, before/after photos and discount campaigns as prohibited advertising for health
professionals, including dietitians. Don't add them back, or "free consultation" offers, without
checking the current regulation (Resmî Gazete, 12 Nov 2025) or asking the Türkiye Diyetisyenler Derneği.

## Adding content

- **Recipes:** `src/content/recipes/tr/` and `src/content/recipes/en/`. Copy an existing file.
  Give the Turkish and English versions the same `key` so the language switch links them.
  `months` (0 = January) controls when a recipe appears in the seasonal wheel on the home page.
- **Articles:** `src/content/blog/tr/` and `src/content/blog/en/`, same `key` rule.
  `draft: true` hides an article from the live site.
- **Services, FAQ, testimonials, seasonal produce:** `src/data/content.ts`.
- **Interface text** (menus, buttons): `src/i18n/ui.ts`.

> The recipes, articles, privacy notice and service descriptions are written drafts.
> Doğa should review them, and the KVKK notice should be checked by someone qualified,
> before launch.

## Deploy

The site is fully static. Any of these host it free:

- **Netlify** or **Cloudflare Pages:** connect the Git repository, build command `npm run build`,
  output folder `dist`.
- **Vercel:** import the repository; Astro is detected automatically.
- **Existing hosting (cPanel etc.):** run `npm run build` and upload the contents of `dist/`.

After the domain points at the new host, submit `https://diyetisyendogauzun.com.tr/sitemap.xml`
in Google Search Console.

## Technical notes

- **Astro is pinned to 5.x on purpose.** Astro 6+ uses the Rolldown bundler, whose native
  Windows module is blocked on this PC by Windows Smart App Control. Astro 5's toolchain
  (Vite 6, Rollup, esbuild) runs fine. On another machine, or once Rolldown ships a signed
  binary, upgrading is possible.
- Page transitions use the browser's native View Transitions (no JavaScript);
  browsers without support simply load pages normally.
- All motion respects the "reduce motion" accessibility setting.
- Structure: `src/views/` holds each page's layout (shared by both languages);
  `src/pages/` holds thin route files that set the language.
