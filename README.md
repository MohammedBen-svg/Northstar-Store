# Northstar — considered laptop store

A responsive React storefront concept for exploring a curated laptop collection. Built as a front-end portfolio project with product discovery, comparison, personalization, saved items, demo checkout, editorial content, and order lookup.

## Run locally

Requirements: Node.js 18+ and npm.

    npm install
    npm start

Open http://localhost:3000. Create a production build with `npm run build`, or run the UI test with `npm test -- --watchAll=false`.

## Pages and features

- **Shop** (/): 12 laptops, search, category, brand, price, screen-size, memory and approximate-weight filters, sorting, and recent views.
- **Laptop details** (/laptop/:id): configurable memory/storage/finish, indicative pricing, specs, wishlist, comparison and related products.
- **Finder** (/finder): guided recommendation flow.
- **Compare** (/compare): side-by-side specs, price, rating, and approximate weight for up to three products.
- **Product reviews and Q&A**: illustrative rating breakdown/reviews with local helpful toggles and session-only question posting.
- **Reviews hub** (/reviews): browse product rating summaries and jump to each product’s sample reviews.
- **Deals/value picks** (/deals): curated sample offers without false markdown or live-availability claims.
- **Wishlist** (/wishlist) with named local collections, **bag** (/cart), **accessories** (/accessories), **savings studio** (/savings) with trade-in range and monthly arithmetic demos, and **checkout** (/checkout).
- **Order status** (/order-status): look up demo orders in the same browser using order number and email.
- **Account** (/account): local demo sign-up/sign-in with browser-only order history (/account/orders); do not use a real password.
- **Guides** (/guides, /guides/:slug), **support** (/support), **shipping**, **returns**, and **about** pages.
- Product image zoom/crop gallery, expanded illustrative specs, rule-based related picks, delivery estimate preview, responsive navigation/footer/filter controls, persistent cart/wishlist/compare/order history, currency selector (USD/EUR/GBP), featured carousel, FAQ accordions, scroll reveal/progress/parallax, floating shapes, and 3D-style cards, with reduced-motion support.
- Persistent light/dark theme toggle and a once-per-session, dismissible demo value-picks notification with a reopenable mini-offers panel.

## Demo boundaries

This is a front-end portfolio prototype. Product data, prices, FX conversion rates, ratings/reviews, specifications, weights, shipping estimates, accessories, and savings/trade-in values are illustrative. Several catalogue items reuse the small set of sample product images; gallery crops are not additional product photographs. The checkout creates a local demo order only: it does not process payment, contact a payment provider, send email, check real inventory, or fulfill shipments. Order history, preferences, saved collections, and demo account state are stored in this browser's local storage; account sign-in is not secure authentication and must not use real credentials. Newsletter/support/review interactions are demonstrations without a connected service. Replace sample data with verified content and connect secure backend, payment, inventory, fulfilment, email, and appropriate privacy/legal policies before any real commerce use.

The original task-manager and phone-shop exercises remain in src/Compoent/ and src/StoreComponent/; the active app is the Northstar storefront in src/ComputerStore/.
