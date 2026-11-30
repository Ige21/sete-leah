# Sete Leah — website concept

React + Vite proposal site for [@sete_leah_](https://www.instagram.com/sete_leah_/): vehicle sales, rentals & chauffeur service in Lagos.

## Run it

```bash
npm install      # first time only
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

## Project structure

```
src/
  main.jsx, App.jsx, App.css   entry, routes (/ and /inventory), page curtain
  index.css                    colours, fonts, buttons, form controls
  data/
    business.js                phone, WhatsApp, Instagram, location   ← contact details
    inventory.js               the cars, prices (₦M), specs, pre-orders ← update listings here
    home.js                    services, chauffeur occasions, fleet, pre-order steps
  pages/                       Home, Inventory (+ .css)
  sections/                    each home section as .jsx + .css
  components/                  Nav, Loader, Footer, Cursor, CarCard, CarDrawer, Filters (+ .css)
  three/CarRing.js             the 3D drag-to-spin car ring in the hero
  lib/                         finance maths, scrolling helper
  hooks/                       scroll reveals, magnetic buttons
public/images/                 stock photos (Unsplash licence) standing in for real car photos
```

## Before going live

- Replace stock photos with Sete Leah's own photos (`public/images/` + `photos` in `src/data/inventory.js`).
- Confirm the phone number is on WhatsApp, the finance rate/terms, rental pricing and the "Certified dealer" claim.
- Deploy on Netlify or Vercel (build `npm run build`, output `dist`). `public/_redirects` handles `/inventory` on Netlify.
