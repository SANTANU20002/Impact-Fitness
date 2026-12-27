# Impact Fitness (React + Vite)

    npm install
    npm run dev       # development server
    npm run build     # production build in dist/
    npm run preview   # serve the build

Needs Node 18 or newer. Serve from the domain root (asset paths start with /assets).

## Layout
- src/components/common: Header, Footer
- src/components/home: one component per page section, rendered in order by src/pages/Home.jsx
- src/layouts/MainLayout.jsx: header, footer and floating widgets
- src/styles/global.css: original stylesheet in its original order (order affects the design)
- src/assets/fonts, public/assets/images: files extracted from the original

## Things to know
- Interactions (sliders, menus, animations, popups) run from the original bundle,
  public/assets/js/script.js. It was not rewritten as React hooks. It loads after React renders
  and changes the DOM directly, including runtime inline styles. Avoid state updates that
  re-render this markup, or replace that widget's script behaviour first.
- The site was exported from WordPress. Cart/wishlist requests need that backend and fail here
  (they also fail in the static original).
- The bundle can open YouTube, Vimeo or Google Maps in its lightbox; those need a connection.

## Pages
/about, /services, /membership, /shop, /contact. On a static host, send unknown paths to index.html.
Contact form and cart are not connected to a backend. Replace YOUR-DOMAIN in public/sitemap.xml.
