# Ranicana Brand Store

A multi-page React + Tailwind storefront for the Ranicana fruit-drink brand,
with a rotating 3D can (React Three Fiber) on the Home and Product pages.

## Design tokens used
- Colors: Cobalt `#1F2D6B` (brand blue), Sunburst `#FFD400`, Citrus `#F5821F`,
  Mango `#FFB627`, Cream `#FFF8ED`, Ink `#12142B`.
- Type: Archivo Black (display), Inter (body), JetBrains Mono (nutrition/data labels).
- Signature element: `BrushDivider.jsx` — an SVG paint-swipe divider that
  re-draws the yellow brush stroke from the can label as a recurring section
  break, so every scroll transition echoes the physical product.

## 1. Folder structure

```
ranicana-store/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── assets/
│       ├── orange-can.jpg      # your uploaded can photos
│       └── mango-can.jpg
└── src/
    ├── main.jsx
    ├── App.jsx                 # React Router routes live here
    ├── index.css
    ├── data/
    │   └── products.js         # edit copy/nutrition here, not in pages
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── ProductCard.jsx
    │   ├── BrushDivider.jsx    # signature SVG divider
    │   └── Can3D.jsx           # react-three-fiber rotating can
    └── pages/
        ├── Home.jsx
        ├── Store.jsx
        ├── ProductDetail.jsx   # route: /product/:slug
        └── About.jsx
```

## 2. Install & run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

## 3. Routing

Four routes, wired in `src/App.jsx` with `react-router-dom`:

| Path              | Page             |
|-------------------|------------------|
| `/`               | Home             |
| `/store`          | Store (grid)     |
| `/product/:slug`  | Product Detail (`orange` / `mango`) |
| `/about`          | About            |

Every "View Details" / "Shop Now" button is a `<Link>`, so it's a real
navigation (with working browser back/forward), not a fake scroll-to-anchor.

To add a third flavor later: add one object to `src/data/products.js` —
the Store grid, product-card, and detail page all read from that file
automatically. No page edits needed.

## 4. The 3D can (Can3D.jsx)

Built with `@react-three/fiber` + `@react-three/drei`:
- The can photo is wrapped onto a cylinder (`cylinderGeometry`) as a texture,
  so it reads as a real object, not a flat image.
- `useFrame` drives a slow constant Y-axis spin; `OrbitControls` lets the
  visitor drag to look around (zoom/pan disabled so it can't get lost).
- `Environment preset="city"` gives it realistic reflections; `ContactShadows`
  grounds it visually instead of floating.

If you want a heavier "premium unboxing" feel, the easiest upgrades are:
1. Swap `Environment preset="city"` for `"studio"` for softer, flatter light.
2. Add a second light with a colored `color` prop (e.g. `#FFD400`) at low
   intensity for a warm rim-light matching the brand yellow.
3. Replace the cylinder with a real can `.glb` model (e.g. exported from
   Blender) and drop the label photo on it as a material — this gives you
   embossed rim/lid geometry instead of a plain cylinder.

## 5. About the product photos / background removal

Your two uploaded cans (`orange-can.jpg`, `mango-can.jpg`) already sit on a
clean white background, so they drop into the design without any masking —
that's what's wired up in `products.js` right now.

If you specifically want **transparent PNGs** (e.g. to float the can over a
colored hero background with a drop shadow instead of a white card):

1. Run each image through a background remover — `remove.bg`, Photoshop's
   "Remove Background", or the open-source `rembg` CLI:
   ```bash
   pip install rembg --break-system-packages
   rembg i orange-can.jpg orange-can.png
   rembg i mango-can.jpg mango-can.png
   ```
2. Drop the resulting `.png` files into `public/assets/`.
3. Update the `image` field for each product in `src/data/products.js` to
   point at the `.png` instead of the `.jpg`.

This step is optional for the current design — it only matters if you
change the hero/card backgrounds away from solid color blocks.

## 6. Deployment

The app is a static Vite build, so it deploys anywhere that serves static
files:

**Vercel / Netlify (recommended, zero-config):**
- Build command: `npm run build`
- Output directory: `dist`
- Framework preset: Vite

**Any static host (S3, GitHub Pages, etc.):**
```bash
npm run build
# upload the contents of dist/
```

If you deploy under a sub-path (e.g. `yoursite.com/ranicana/`), add
`base: '/ranicana/'` to `vite.config.js`.

## 7. Dependencies (already in package.json)

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.26.2",
  "@react-three/fiber": "^8.17.10",
  "@react-three/drei": "^9.114.3",
  "three": "^0.169.0",
  "framer-motion": "^11.11.9"
}
```
`framer-motion` is included and ready if you want to add page-transition
animations later — it isn't required by the current build.

## 8. Notes / next steps you may want
- Mobile nav currently shows Store/About inline (no hamburger drawer) to
  keep the scope tight — easy to extend with a slide-in menu component.
- Add real checkout (Stripe/Shopify) by wiring the "Shop Now" button on the
  Store page to a cart flow — currently it's a brand storefront, not a
  transactional cart, per the brief's "brand store" framing.
