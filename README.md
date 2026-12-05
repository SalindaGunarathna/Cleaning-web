# Dilisena Home Care – website

Simple React (Vite) website for a home cleaning service in Colombo. No backend: bookings go straight to WhatsApp.

## Run it

```bash
npm install
npm run dev      # open http://localhost:5173
npm run build    # production files in /dist
```

## Make it yours (5 minutes)

1. **`src/config.js`** – phone number, email, hours, services, areas, FAQ, and photos. Everything is in this one file.
2. **Photos** – the gallery uses free Unsplash stock photos. Swap in real photos of your own jobs (put them in `public/images/` and use `/images/kitchen1.jpg`). Real work photos build far more trust than stock.
3. **About page** – `src/pages/About.jsx`: replace the story with your real one.
4. **Domain** – search-replace `dilisena.lk` in `index.html`, `public/robots.txt` and `public/sitemap.xml` with your real domain.

## Deploy (free)

- **Netlify** or **Vercel**: connect the repo, build command `npm run build`, output folder `dist`. Page routing (`/about`) already works on both (`public/_redirects`, `vercel.json`).

## Getting found on Google

The site already has: page titles and descriptions per page, local-business structured data (HouseCleaningService), FAQ structured data, `sitemap.xml`, `robots.txt`, mobile-friendly layout and fast loading.

What makes the biggest difference after launch:
1. Create a free **Google Business Profile** ("Dilisena Home Care", category *House cleaning service*, Colombo) and link the website. This is what puts you on Google Maps and "cleaning near me" results.
2. Add the site in **Google Search Console** and submit `https://yourdomain/sitemap.xml`.
3. Ask happy customers to leave Google reviews.
4. Use the same name, phone and area on Facebook, Instagram, and ikman.lk listings.
