# Nyar-Migori Nutri-Haven

[![Deploy static site to GitHub Pages](https://github.com/38780431/Nyar-migori-Nutri-haven/actions/workflows/pages.yml/badge.svg)](https://github.com/38780431/Nyar-migori-Nutri-haven/actions/workflows/pages.yml)

A responsive static website for browsing the Nutri-Haven menu and contacting the business.

## Features

- Responsive home, deals, shop, testimonials, and contact sections
- Working mobile navigation menu
- Client-side cart with quantity and total
- WhatsApp handoff for cart orders and contact enquiries

The site does not process payments or submit data to a server. Visitors review their message in WhatsApp before sending it.

The visual direction is adapted from the free [Sarab restaurant template](https://themewagon.com/themes/sarab/) by [BestWPWare](https://bestwpware.com/). Attribution is retained in the site footer.

## Run locally

Open `index.html` in a browser, or serve this directory with a local static server, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy on GitHub Pages

The included GitHub Actions workflow deploys the site whenever changes are pushed to `main`. For the first deployment, open **Settings > Pages**, set **Build and deployment > Source** to **GitHub Actions**, and save. You can then push to `main` or run the workflow manually from the **Actions** tab. The published site URL is:

https://38780431.github.io/Nyar-migori-Nutri-haven/

Keep `index.html`, `style.css`, `script.js`, and the image files at the same directory level so their relative paths resolve.

The site can also be deployed to Vercel or another static host.

Update the business WhatsApp number in `script.js` and the contact details and social links in `index.html` before publishing.
