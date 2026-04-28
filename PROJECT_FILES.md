# AK Customs – Complete Project File Manifest

All files below exist and contain full code as specified. Paths are relative to project root.

---

## Config & entry

| File | Description |
|------|--------------|
| `package.json` | Dependencies: react, react-dom, bootstrap, react-icons, vite, @vitejs/plugin-react |
| `vite.config.js` | Vite + React plugin config |
| `index.html` | HTML shell, SEO title/meta, root div, script to main.jsx |
| `src/main.jsx` | ReactDOM root, renders App |
| `src/App.jsx` | Imports Bootstrap CSS/JS, global.css, all sections; SEO useEffect; section-reveal observer; layout + main content |

---

## Styles

| File | Description |
|------|--------------|
| `src/styles/theme.css` | CSS variables: colours, fonts, radius, shadow, overlay |
| `src/styles/global.css` | Reset, typography, section-reveal, card zoom, overlays, btn-ak, navbar-scrolled, floating-actions, form/accordion dark theme, utilities (text-accent, bg-ak-*, bg-accent, cursor-pointer) |

---

## Data

| File | Description |
|------|--------------|
| `src/data/brand.js` | brand: name, tagline, shortDescription, aboutHeadline, aboutCopy, highlights[], stats[] |
| `src/data/services.js` | services[] (id, title, shortDescription, fullDescription, image, benefits[], anchorId, category), serviceCategories[] |
| `src/data/gallery.js` | galleryItems[] (id, title, category, image, caption), galleryFilters[] |
| `src/data/beforeAfter.js` | beforeAfterItems[] (id, carName, beforeImage, afterImage, tags[], caption) |
| `src/data/testimonials.js` | testimonials[] (id, name, car, rating, review) |
| `src/data/faq.js` | faqItems[] (id, question, answer) |
| `src/data/contact.js` | contact: address, phone, whatsapp, email, instagram, workingHours, whatsappMessage |
| `src/data/instagram.js` | instagramPosts[] (id, image, link, caption), instagramHandle |
| `src/data/process.js` | processSteps[] (step, title, description, icon) |
| `src/data/whyChooseUs.js` | whyChooseUsItems[] (id, title, description, icon) |

---

## Layout components

| File | Description |
|------|--------------|
| `src/components/layout/Navbar.jsx` | Sticky navbar, brand, nav links (Home, Services, Gallery, About, FAQ, Contact), WhatsApp/Call/Instagram CTAs, mobile toggle, scroll state |
| `src/components/layout/Footer.jsx` | Brand, short description, quick links, contact (address, phone, email), Instagram link, copyright |
| `src/components/layout/FloatingActions.jsx` | Fixed WhatsApp + Call buttons (bottom right) |

---

## Common components

| File | Description |
|------|--------------|
| `src/components/common/SectionHeading.jsx` | title, optional subtitle, centred heading |
| `src/components/common/ServiceCard.jsx` | Card: image (zoom), overlay, title, shortDescription, Know More → #anchorId |
| `src/components/common/GalleryItem.jsx` | Card: image, category badge, title, caption; onClick opens lightbox |
| `src/components/common/TestimonialCard.jsx` | Stars, review quote, name, car |
| `src/components/common/FaqItem.jsx` | Accordion item: question (button), collapse, answer; data-bs-parent #faqAccordion |
| `src/components/common/LightboxModal.jsx` | Full-screen overlay, image, title, category, caption, close button; onClose on backdrop click |

---

## Section components

| File | Description |
|------|--------------|
| `src/components/sections/HeroSection.jsx` | Full-width hero, background image + overlay, tagline, shortDescription, Get Quote / View Services / Instagram / WhatsApp, stats strip |
| `src/components/sections/AboutSection.jsx` | SectionHeading, two-column (image + aboutCopy + highlights list) |
| `src/components/sections/ServicesSection.jsx` | SectionHeading, grid of ServiceCard from services data |
| `src/components/sections/ServiceDetailsSection.jsx` | SectionHeading, alternating rows for vinyl-wrap, ppf, ceramic-coating, custom-paint, bodykits, custom-interiors, complete-modifications (image, fullDescription, benefits, Get a Quote) |
| `src/components/sections/GallerySection.jsx` | SectionHeading, filter tabs (galleryFilters), grid of GalleryItem, LightboxModal state |
| `src/components/sections/BeforeAfterSection.jsx` | SectionHeading, cards: before/after images, carName, tags, caption |
| `src/components/sections/ProcessSection.jsx` | SectionHeading, 5 process step cards with icons (chat, clipboard, palette, wrench, key) |
| `src/components/sections/WhyChooseUsSection.jsx` | SectionHeading, 6 icon cards from whyChooseUsItems (star, gear, brush, shield, people, check) |
| `src/components/sections/InstagramSection.jsx` | SectionHeading, grid of Instagram post links/images, Follow @handle CTA |
| `src/components/sections/TestimonialsSection.jsx` | SectionHeading, desktop: grid of TestimonialCard; mobile: single card + dot pagination |
| `src/components/sections/FaqSection.jsx` | SectionHeading, accordion (id faqAccordion) of FaqItem |
| `src/components/sections/ContactSection.jsx` | SectionHeading, workshop info, map placeholder, form (name, phone, email, carModel, service select, message), submit → success message |

---

## Public assets

| File | Description |
|------|--------------|
| `public/favicon.svg` | Simple AK favicon (red rect + text) |
| `public/images/README.md` | Instructions for hero, about, services/, gallery/, before-after/, instagram/ image paths |

---

## Total

- **Config/entry:** 5
- **Styles:** 2
- **Data:** 10
- **Layout:** 3
- **Common:** 6
- **Sections:** 12
- **Public:** 2  

**Total project source files: 40** (excluding node_modules and dist).

All of the above files are present and contain complete, production-style code as specified for the AK Customs SPA.
