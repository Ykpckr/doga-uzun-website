# Publishing the site on Netlify: step by step

The site is ready: it builds cleanly, and `netlify.toml` and `public/_headers` already hold all
Netlify settings. You choose between two routes:

- **Route A, GitHub + Netlify (recommended):** every future change goes live automatically when you push it.
- **Route B, drag and drop (fastest, ~5 minutes):** good for a first look, but each update means
  rebuilding and dragging the folder again.

Both end with the same domain steps (Part 3).

---

## Part 1, Route A: put the code on GitHub

1. Create a free account at <https://github.com> (skip if you have one).
2. Click **New repository**, name it `doga-uzun-website`, choose **Private**, and don't add a README.
   Click **Create repository** and keep the page open; it shows the repository address.
3. Open PowerShell in the project folder (`C:\Users\yakup\Desktop\Claude Code\doga-uzun-website`)
   and run these one at a time. Replace `YOUR-USERNAME` with your GitHub username:

   ```powershell
   git init
   git add .
   git commit -m "Doğa Uzun website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/doga-uzun-website.git
   git push -u origin main
   ```

   The first push opens a GitHub sign-in window; sign in there.
   (`node_modules`, `dist` and the raw Instagram downloads are excluded automatically by `.gitignore`.)

## Part 2, Route A: connect Netlify

4. Go to <https://app.netlify.com/signup> and sign up **with GitHub**.
5. Click **Add new site → Import an existing project → GitHub**, allow access, and pick `doga-uzun-website`.
6. **Important:** the repository's top folder is `Claude Code`, and the site lives in the
   `doga-uzun-website` subfolder. In the build settings, set **Base directory** to
   **`doga-uzun-website`**. Netlify then reads the rest from `netlify.toml` (build command
   `npm run build`, publish directory `dist`). Leave everything else as it is and click **Deploy**.
7. Wait 1–2 minutes. When the deploy says **Published**, open the link (something like
   `random-name-123.netlify.app`) and look around.
8. Give it a tidier address: **Site configuration → Change site name** → e.g. `dogauzun`
   (address becomes `dogauzun.netlify.app`; you'll need it in Part 3).

From now on, to update the site: edit files, then run
`git add .`, `git commit -m "describe the change"`, `git push`. Netlify rebuilds and publishes by itself.

---

## Route B instead: drag and drop

1. In PowerShell, in the project folder, run `npm run build`.
2. Go to <https://app.netlify.com/drop> (sign up if asked).
3. Drag the **`dist`** folder (inside the project folder) onto the page. It's online within seconds.
4. Rename it under **Site configuration → Change site name**, then continue with Part 3.

To update later: run `npm run build` again and drag the new `dist` folder onto the site's
**Deploys** page.

---

## Part 3: connect diyetisyendogauzun.com.tr

This replaces the old prototype site at that address. Doğa's email (Gmail) isn't affected.

9. In Netlify: **Domain management → Add a domain** → type `diyetisyendogauzun.com.tr` → **Verify** → **Add domain**.
   Netlify adds `www.diyetisyendogauzun.com.tr` too. When asked about DNS, keep your current DNS
   provider ("external DNS"), and note the instructions it shows.
10. Log in where the domain was registered (the Turkish registrar's control panel, e.g. Natro,
    Turhost, İsimtescil, or wherever the .com.tr domain was bought). Open **DNS management** and:
    - **Delete** the existing `A` and `AAAA` records for `@` (the bare domain) and for `www`.
      They point to the old site. Leave any `MX` or `TXT` records alone.
    - **Add** an `A` record: host `@`, value **`75.2.60.5`**.
    - **Add** a `CNAME` record: host `www`, value **`dogauzun.netlify.app`** (your Netlify address from step 8).
11. Wait. It often works within an hour but can take up to 48 hours. Netlify's Domain management page
    shows a green check when it sees the records, then issues the free HTTPS certificate automatically.
12. In **Domain management**, set **`diyetisyendogauzun.com.tr`** (without www) as the **primary domain**,
    because the site's search-engine links use that form. `www` then redirects to it.
    Check that **HTTPS** shows the certificate as active.

If HTTPS won't activate after a day: make sure there's exactly one `A` record for `@` and no `AAAA` records left.

---

## Part 4: right after launch (15 minutes)

13. **Set up the contact form (Netlify Forms).** In Netlify: **Forms → Enable form detection**, then
    redeploy. Then **Forms → Submission notifications → Add notification → Email notification** for the
    form `on-gorusme`, sent to dytdogauzun@gmail.com. Send a test request from the live İletişim page and
    check her inbox (and Spam). Details: README, "Contact form".
14. **Check on a phone:** the menu, the "Nereden başlamalıyım?" guide, WhatsApp buttons, the map, the
    BMI calculator, and the English version (EN in the header).
15. **Test the share preview:** paste the site address into a WhatsApp chat to yourself. The card should
    show the pomegranate image and "Sağlıklı yaşam bir yarış değil."
16. **Google Search Console** (<https://search.google.com/search-console>): add the domain property,
    verify it with the TXT record Google gives you (added at the registrar, like step 10), then under
    **Sitemaps** submit `sitemap.xml`. This gets the pages into Google faster.
17. **Google Business Profile**, if Doğa has one: set the website to `https://diyetisyendogauzun.com.tr`
    and make sure the address and phone there match the site exactly.
18. Cancel the old hosting for the prototype site once the new one is live (if it was paid hosting).

---

## Before launch: content Doğa should read once

- Recipes, articles and service texts were drafted for her; she should check they match how she works.
- The KVKK privacy notice is a careful draft; ideally someone qualified reviews it.
- Turkish health-advertising rules: client testimonials, before/after photos and "free" offers were
  deliberately left out. Keep it that way unless the Türkiye Diyetisyenler Derneği confirms otherwise.
