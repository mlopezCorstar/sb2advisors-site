# sb2advisors-site

Static copy of the SB2 Advisors website (originally WordPress 7.1 with the Thesis theme), captured 2026-12-04 for re-hosting at **sb2advisors.com**.

Plain HTML/CSS/JS, no build step and no server code. Each page lives at `<slug>/index.html`, so URLs match the original site.

## Deploy with GitHub Pages
1. Repo **Settings > Pages** > Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
2. After the domain is bought: in **Settings > Pages > Custom domain** enter `sb2advisors.com` (this adds a `CNAME` file), then tick **Enforce HTTPS**.
3. DNS at the registrar:
   - `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` for `www` -> `mlopezcorstar.github.io`

## Changes from the original
- **Name:** the firm now reads "SB2 Advisors" everywhere (page titles, text, logo). The logo keeps the original SB2 mark and tagline; only the word was redrawn, in the original font (Bahnschrift Light). Generic words like "outside consultants" and the "Certified Management Consultant" credential are unchanged.
- **Home slider:** `wp-content/thesis/boxes/business-slider/js/jquery.slitslider.js` is patched (search for "SB2 fix"). The original locked up halfway through a slide change when the browser was busy, so the dots stopped working. Now every slide change finishes, and a dot click during an animation jumps straight to the chosen slide.
- **Phones and tablets:** `assets/phone.css` (linked at the end of every page's `<head>`) fixes the theme's fixed-width layout, which scrolled sideways and cut off text on phones and tablets. It only applies below 1000px wide, so the desktop look is unchanged. It lets the page fit the screen, centres the logo and menu on phones, makes the slider text readable, lets wide tables fit, uses 16px newsletter boxes so iPhones don't zoom in, and gives the slider dots a bigger tap area. If the site is ever re-mirrored, re-add `<link rel="stylesheet" href="assets/phone.css" media="screen" />` (with `../` per folder level) before `</head>`.

## Known limits of the static copy
- Email links use `@sb2advisors.com` addresses. IONOS forwards mail sent to any address at the domain (catch-all) to info@sb2advisors.com.
- The original Mailchimp newsletter list no longer exists, so the newsletter box now opens the visitor's email program with a sign-up message to info@sb2advisors.com (subject "Newsletter signup"). There is no WordPress admin, comments, search, or RSS feed.
- A few theme images/fonts were already missing (404) on the original site.
- `sample-page/` is the WordPress default page that was live on the original site; delete it if unwanted.
