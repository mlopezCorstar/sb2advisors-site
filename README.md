# sb2advisors-site

Static copy of the SB2 Consultants website (originally https://sb2consultants.com/, WordPress 7.1 with the Thesis theme), captured 2026-12-04 for re-hosting at **sb2advisors.com**.

Plain HTML/CSS/JS, no build step and no server code. Each page lives at `<slug>/index.html`, so URLs match the original site.

## Deploy with GitHub Pages
1. Repo **Settings > Pages** > Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
2. After the domain is bought: in **Settings > Pages > Custom domain** enter `sb2advisors.com` (this adds a `CNAME` file), then tick **Enforce HTTPS**.
3. DNS at the registrar:
   - `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` for `www` -> `mlopezcorstar.github.io`

## Known limits of the static copy
- Email links still use `@sb2consultants.com` addresses; update them if mailboxes move.
- The newsletter form posts to Mailchimp and still works; there is no WordPress admin, comments, search, or RSS feed.
- A few theme images/fonts were already missing (404) on the original site.
- `sample-page/` is the WordPress default page that was live on the original site; delete it if unwanted.
