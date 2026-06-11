# Marlon Nyaboke — Physiotherapy Website

A premium, modern physiotherapy portfolio website built with Next.js 15, Tailwind CSS, Framer Motion, and TypeScript.

## Tech Stack
- **Next.js 15** (App Router)
- **Tailwind CSS** 
- **Framer Motion** (animations)
- **TypeScript**
- **Lucide React** (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Sections
1. **Hero** — Full-screen hero with animated background, floating stats, CTA buttons
2. **About / Trust** — Why Choose Marlon cards with staggered animations
3. **Interactive Body Map** — Click body regions to explore conditions & treatments
4. **Services** — 6 expandable service cards
5. **Recovery Journey** — 6-step animated timeline
6. **Stats** — Animated counters (750+ patients, 8+ years, 95% satisfaction)
7. **Patient Stories** — Carousel with challenge/treatment/outcome
8. **Resource Centre** — Featured article + 4 resource cards
9. **FAQ** — Animated accordion
10. **Contact** — Form + WhatsApp CTA + contact details
11. **Footer** — Links, social, contact info

## Customisation

### Update Contact Details
In `components/FaqAndContact.tsx` and `components/Footer.tsx`:
- Replace `+254 700 000 000` with Marlon's real number
- Replace `marlon@physiokenya.com` with real email
- Update address/location

### WhatsApp Link
Search for `wa.me/254700000000` across all files and replace with real number.

### Add Real Photo
In `components/Hero.tsx`, replace the SVG silhouette block with:
```jsx
<Image src="/marlon.jpg" alt="Marlon Nyaboke" fill className="object-cover" />
```
Place the photo at `public/marlon.jpg`.

### Google Maps Embed
In `components/FaqAndContact.tsx`, replace the map placeholder with:
```jsx
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
  width="100%" height="160" style={{border:0}} allowFullScreen loading="lazy"
  className="rounded-2xl"
/>
```

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments.

## Performance
- Static generation (SSG) for all pages
- Framer Motion lazy-loaded animations
- Google Fonts loaded via CSS `@import`
- All images use Next.js `<Image>` component (when added)

