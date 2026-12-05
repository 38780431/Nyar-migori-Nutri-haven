# Nyar-Migori Nutri-Haven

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

## Deploy

This is a static site and can be deployed to GitHub Pages, Vercel, or another static host. Keep `index.html`, `style.css`, `script.js`, and the image files at the same directory level so their relative paths resolve.

Update the business WhatsApp number in `script.js` and the contact details and social links in `index.html` before publishing.
