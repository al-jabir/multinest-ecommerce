# Multinest Ecommerce

A React + Vite ecommerce learning project focused on **business logic first, UI second**.

This project is designed to help you understand how a frontend ecommerce app actually works while building it step by step. Instead of only making static pages, it already includes product catalog flow, cart logic, wishlist logic, checkout flow, toast notifications, and a richer landing page structure.

## What This Project Includes

- React 19 + Vite setup
- Tailwind CSS 4 styling
- Hash-based page navigation
- Product catalog with local data
- Search, category filter, and sorting
- Product details page
- Cart add, remove, and quantity update logic
- Wishlist add/remove logic
- Checkout form with demo order creation
- Toast notifications using `react-toastify`
- Responsive landing page sections:
  - Hero
  - Brand
  - About
  - Collection
  - Discover
  - Team

## Business Logic Covered

This project is useful for learning because it does not stop at UI.

It includes real frontend ecommerce logic such as:

- `products` as the main source of truth
- discounted sale price calculation
- unique category generation
- search across product name, brand, category, and tags
- cart data stored as `productId + quantity`
- derived cart items by joining product data with cart state
- subtotal, shipping, VAT, savings, and total calculation
- stock-aware cart updates
- wishlist state management
- localStorage persistence for cart, wishlist, and filters
- checkout form data converted into a final order object

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Toastify

## Project Structure

```text
src/
  assets/         Landing page assets, brand logos, payment icons, section media
  Components/     Shared UI pieces such as Header, Footer, ProductCard, CartSummary
  Context/        Global store and shared ecommerce state
  Data/           Product data
  Hooks/          Reusable hooks like hash-based routing
  Images/         Product and blog image files
  Pages/          App pages like Home, Shop, ProductDetails, Cart, Checkout
  Utils/          Business logic helpers for pricing, filtering, totals
```

## Key Files

- `src/Context/StoreContext.jsx`
  - global store for cart, wishlist, filters, totals, and product lookup
- `src/Utils/shop.js`
  - reusable ecommerce helper logic
- `src/Data/products.js`
  - product catalog data used across the app
- `src/Pages/Index.jsx`
  - home page with hero, brand, about, collection, discover, team sections
- `src/Pages/Shop.jsx`
  - product listing page with filter and sorting UI
- `src/Pages/Cart.jsx`
  - cart page with quantity and total updates
- `src/Pages/Checkout.jsx`
  - checkout form and demo order creation flow

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

### 3. Create a production build

```bash
npm run build
```

### 4. Preview the production build

```bash
npm run preview
```

## Available Scripts

- `npm run dev`
  - starts the Vite development server
- `npm run build`
  - builds the app for production
- `npm run preview`
  - previews the production build locally
- `npm run lint`
  - runs ESLint

## Current Learning Flow

If you are using this project to learn React ecommerce development, the best order is:

1. Understand the product data shape in `src/Data/products.js`
2. Study pricing and cart math in `src/Utils/shop.js`
3. Read global state flow in `src/Context/StoreContext.jsx`
4. Check how `Shop.jsx` consumes filtered product data
5. Check how `ProductDetails.jsx` sends quantity into cart logic
6. Check how `Cart.jsx` updates quantity and reacts to derived totals
7. Check how `Checkout.jsx` turns form inputs into an order object

## Notes

- This project currently uses local data, not a real backend API
- Navigation is hash-based for learning simplicity
- Cart and wishlist data are persisted in localStorage
- Toast notifications are used for actions like add to cart, remove from cart, wishlist updates, and order placement

## Future Improvements

- Replace local data with real API integration
- Add authentication and user account flow
- Add coupons and discount codes
- Add order history and real backend checkout
- Improve mobile navigation
- Add testing for cart and checkout logic

## License

This project is for learning and practice.
