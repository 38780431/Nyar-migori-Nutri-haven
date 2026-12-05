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

## Deploy on GitHub Pages

The site files are in the repository root. In **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. GitHub Pages will publish the site from that branch and update it whenever changes are pushed to `main`. The site URL is:

https://38780431.github.io/Nyar-migori-Nutri-haven/

After saving the publishing source, push a commit to `main` to start the first build. Check the repository's **Actions** tab for the Pages build and deployment status.

Keep `index.html`, `style.css`, `script.js`, and the image files at the same directory level so their relative paths resolve.

The site can also be deployed to Vercel or another static host.

Update the business WhatsApp number in `script.js` and the contact details and social links in `index.html` before publishing.
