<div align="center">

# LUXORA

### Fashion, considered.

An editorial storefront and admin studio for a fictional luxury fashion label.

![React](https://img.shields.io/badge/React-19-20211E?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-6-20211E?style=for-the-badge&logo=vite&logoColor=F7D17E)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-20211E?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![React Router](https://img.shields.io/badge/React_Router-7-20211E?style=for-the-badge&logo=reactrouter&logoColor=F44250)
![Vercel Ready](https://img.shields.io/badge/Vercel-Ready-9D825E?style=for-the-badge&logo=vercel&logoColor=white)

</div>

![LUXORA storefront homepage](docs/screenshots/home.jpg)

> [!IMPORTANT]
> **AI-assisted fictional portfolio project.** Products, customers, orders, and sales are demo content. Checkout processes no real payments or shipments. Data is stored only in the visitor's browser. The admin dashboard is a public demo interface with **no secure administrator authentication**; it must not be used to operate a real store.

## The experience

| Storefront | Admin studio |
| --- | --- |
| 24 curated products with local editorial imagery | Overview metrics, sales chart, and stock alerts |
| Search, category and department filters, and sorting | Product editing and image selection or local upload |
| Size and color variants with stock-aware bag controls | Variant inventory and order status controls |
| Wishlist, demo checkout, confirmation, and order history | Fictional customer profiles and store settings |

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/shop.jpg" alt="LUXORA product catalog with filters" /></td>
    <td width="50%"><img src="docs/screenshots/product.jpg" alt="Sculpted Leather Tote product detail with size, color, and add-to-bag controls" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Shop the collection</strong></td>
    <td align="center"><strong>Explore product details</strong></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/cart.jpg" alt="LUXORA shopping bag with one demo product" /></td>
    <td><img src="docs/screenshots/checkout.jpg" alt="LUXORA demo checkout with order summary" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Review the bag</strong></td>
    <td align="center"><strong>Demo checkout</strong></td>
  </tr>
</table>

![LUXORA admin studio overview](docs/screenshots/admin.jpg)

## Run locally

You need Node.js and npm.

```bash
git clone https://github.com/USERNAME/REPOSITORY.git Luxora
cd Luxora
npm ci
npm run dev
```

Open the local URL printed by Vite. Use `/shop` for the catalog and `/admin` for the fictional admin studio.

```bash
npm test           # existing automated tests
npm run build      # production bundle in dist/
npm run preview    # preview that bundle locally
```

No environment variables are required for the current frontend demo.

## Deploy to Vercel

1. Create an empty GitHub repository, then connect and push this initialized local Git repository:

   ```bash
   git add .
   git commit -m "Prepare LUXORA portfolio deployment"
   git remote add origin https://github.com/USERNAME/REPOSITORY.git
   git push -u origin main
   ```

   Replace `USERNAME/REPOSITORY` with your repository path.
2. Import that GitHub repository into Vercel and select the **Vite** framework preset. Build command: `npm run build`; output directory: `dist`.
3. Deploy without Supabase variables. The app continues to use localStorage in each browser.
4. Open `/shop`, `/checkout`, and `/admin` directly on the deployed URL to confirm client-side routes load. [`vercel.json`](vercel.json) rewrites deep links to `index.html` for React Router.

The local Git repository has no GitHub remote configured. No GitHub or Vercel deployment has been performed.

## Demo data and privacy

- Cart, wishlist, product edits, variant stock, settings, and orders persist in **localStorage on one browser and device**. Clearing site data resets them. They are not shared across visitors or devices.
- Demo checkout accepts shipping information to show an order confirmation. That information remains in the same browser's localStorage. No payment card fields or payment processing are present.
- The admin customer list uses fictional `example.com` profiles. The dashboard does not display checkout contact details.
- The `/admin` route has no authentication. Anyone can open it and alter **their own browser's** demo data. It does not grant access to other visitors' data.
- The newsletter form does not collect or transmit email addresses.

## Project structure

```text
src/
  components/          Storefront components
  context/             Shared shop state and actions
  data/                Seed catalog with 24 products
  pages/               Storefront and admin screens
  services/            Inventory, orders, admin rules, localStorage repository
  styles.css           Storefront design system
  shop.css             Shopping and checkout styles
  admin.css            Responsive admin studio styles
public/images/         Local campaign and product images
docs/screenshots/      Screenshots captured from the running demo
supabase/              Preserved SQL migrations and seed for future work
tests/                 Automated shop and data integrity tests
vercel.json            SPA route fallback for Vercel
```

## Future backend work

The [`supabase/`](supabase/README.md) directory contains prepared PostgreSQL migrations, RLS policies, a fictional checkout function, and seed SQL. **Supabase integration is paused.** Those SQL files have not been applied, and the frontend does not use a Supabase client or Auth. They are retained for a future, separately tested backend integration.

## Credits

LUXORA is an AI-assisted portfolio concept. The brand, products, customers, prices, and orders are fictional. The hero, seasonal, and selected product visuals were generated for this concept; other locally stored editorial photographs originate from [Unsplash](https://unsplash.com/).
