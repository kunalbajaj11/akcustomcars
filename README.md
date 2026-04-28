# AK Customs – Premium Car Modification Website

Single-page React (Vite) website for **AK Customs**, a premium car modification company. Showcases vinyl wrap, PPF, ceramic coating, custom paint, bodykits, interiors, and full builds.

## Stack

- **React 18** + **Vite 5**
- **Bootstrap 5**
- **React Icons**
- Plain CSS (no SCSS)
- Functional components only, no TypeScript, no backend

## Quick start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  assets/
  components/
    common/       # SectionHeading, ServiceCard, GalleryItem, TestimonialCard, FaqItem, LightboxModal
    layout/       # Navbar, Footer, FloatingActions
    sections/     # Hero, About, Services, ServiceDetails, Gallery, BeforeAfter, Process, WhyChooseUs, Instagram, Testimonials, FAQ, Contact
  data/           # brand, services, gallery, beforeAfter, testimonials, faq, contact, instagram, process, whyChooseUs
  styles/         # global.css, theme.css
  App.jsx
  main.jsx
public/
  images/         # Place your hero, services, gallery, before-after, Instagram assets here
```

## Placeholders to replace

Update these when you have final content:

1. **Logo** – Navbar currently uses text "AK Customs"; replace with an image in `Navbar.jsx`.
2. **WhatsApp number** – `src/data/contact.js` → `whatsapp`
3. **Call number** – `src/data/contact.js` → `phone`
4. **Address** – `src/data/contact.js` → `address`
5. **Service list** – `src/data/services.js` (add/remove/edit services)
6. **Images** – Add files under `public/images/` (see `public/images/README.md` for suggested structure)
7. **Featured builds** – `src/data/gallery.js` and `src/data/beforeAfter.js`
8. **Testimonials** – `src/data/testimonials.js`
9. **Instagram** – `src/data/instagram.js` (post links and image paths)
10. **Google Maps** – Contact section has a placeholder; add your embed iframe or link in `ContactSection.jsx`

## Features

- Sticky navbar with scroll-to-section links and WhatsApp / Call / Instagram CTAs
- Hero with headline, CTAs, and optional stats strip
- About, services grid, detailed service blocks, gallery with filter and lightbox
- Before/after cards, process steps, why choose us, Instagram grid, testimonials
- FAQ accordion (Bootstrap), contact form (submit shows success message, no backend)
- Footer with quick links and contact info
- Floating WhatsApp and Call buttons
- Section reveal on scroll, card hover effects, smooth scrolling
- SEO: title and meta description set in `index.html` and updated in `App.jsx`

## Theme

- Dark (black/charcoal) with red accent, light text
- Typography: Inter, bold headings, high contrast
- Overlays and gradients on hero and cards

## Move to Git

Initialize git and create your first commit:

```bash
git init
git add .
git commit -m "Initial commit: AK Customs site"
```

Create a GitHub repository, then connect and push:

```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

## Deploy on Cloudflare Pages

This project is a static Vite build, so deploy it with Cloudflare Pages.

Build settings in Cloudflare Pages:

- Framework preset: `Vite`
- Build command: `npm run build`
- Build output directory: `dist`
- Node version: `18` or newer

Deployment steps:

1. Open Cloudflare Dashboard -> Workers & Pages -> Create application -> Pages.
2. Connect your GitHub repository.
3. Select the branch (`main`).
4. Set the build settings listed above.
5. Deploy.

For later updates, push new commits to `main` and Cloudflare will auto-deploy.
