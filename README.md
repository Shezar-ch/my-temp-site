# The Skin Aesthetics — Static Website

Premium, GenZ-inspired single-page website for **The Skin Aesthetics**, a luxury skincare & aesthetic clinic in Johar Town, Lahore, Pakistan.

Pure HTML, CSS and JavaScript — no frameworks, no build step. Ready to drop into any static host (GitHub Pages, Netlify, Cloudflare Pages, Vercel static).

## ✨ Features

- Sticky glassmorphism navbar with mobile menu
- Hero with animated gradient blobs, floating chips, and shimmer typography
- About, Treatments, Why Choose Us, Gallery, Reviews, FAQ, Contact sections
- Embedded Google Maps location
- Floating WhatsApp + Click-to-Call buttons
- Dark / Light mode (persisted in localStorage)
- Scroll-reveal animations (IntersectionObserver)
- Contact form that opens a pre-filled WhatsApp message
- SEO meta tags, Open Graph, Twitter cards, JSON-LD MedicalBusiness schema
- robots.txt + sitemap.xml
- Fully responsive (mobile, tablet, desktop)
- Respects `prefers-reduced-motion`

## 📁 Project structure

```
/
├── index.html
├── style.css
├── script.js
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── logo.png
    ├── hero-image.jpg
    ├── gallery-1.jpg
    ├── gallery-2.jpg
    ├── gallery-3.jpg
    └── team-placeholder.jpg
```

## 🚀 Deploy to GitHub Pages

1. Create a new GitHub repository (e.g. `the-skin-aesthetics`).
2. Upload **all the files in this folder** to the repo root.
3. In the repo, go to **Settings → Pages**.
4. Under **Source**, select **Deploy from a branch → `main` → `/ (root)`**.
5. Save. Your site will be live at `https://<username>.github.io/<repo>/` in a minute.

Custom domain? Add a `CNAME` file at the repo root with your domain, then point an A or CNAME DNS record at GitHub Pages.

## 🛠️ Customise

| What to change       | Where |
| -------------------- | ----- |
| Phone / WhatsApp     | Search `923079909732` in `index.html` and `script.js` |
| Address              | `index.html` (footer, contact section, JSON-LD) |
| Treatments / prices  | `#treatments` section in `index.html` |
| Colors               | `:root` and `[data-theme="dark"]` blocks at the top of `style.css` |
| Fonts                | Google Fonts `<link>` in `index.html`, then `--font-display` / `--font-sans` in `style.css` |
| Map location         | `<iframe>` in the `.map` section of `index.html` |
| Replace images       | Drop new files into `/assets/` using the same filenames |

## 🧾 Brand

- **Clinic:** The Skin Aesthetics
- **Location:** L Block Road, Johar Town, Lahore, Pakistan
- **Phone / WhatsApp:** +92 307 9909732
- **Tone:** Luxury, trustworthy, modern, conversion-focused

## 📜 License

All site code is provided for use by The Skin Aesthetics. Images are project assets; replace with your own clinic photography before going live.
