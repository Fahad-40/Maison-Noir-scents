# Maison Noir: Perfume Store

A multi-page luxury perfume e-commerce website built with **vanilla JavaScript (ES modules)**, Tailwind CSS and localStorage. No frameworks, no backend.

**Live demo:** [add your live link here]

![Home page](screenshots/home.png)

## Features

- **Shop:** 26 fragrances with search, category filter, price range and sorting (A-Z, price low/high)
- **Pagination:** 8 products per page, resets when filters change
- **Product details:** size selector with live price update, notes breakdown, related products
- **Favorites:** shared across all pages, with a navbar count badge
- **Cart drawer:** add, change quantity, remove, live subtotal, tax and shipping calculation
- **Auth (demo):** signup, login, logout with confirmation modal, profile circle with initials
- **Checkout:** form validation, order summary, order placement
- **Order history:** per-user orders with date, status and items, plus Reorder and Replenish buttons
- **Dark mode:** saved in localStorage
- **Responsive:** works on mobile, tablet and desktop

## Tech Stack

- HTML5
- Tailwind CSS (CDN)
- JavaScript (ES modules)
- localStorage for cart, favorites, users and orders

## Project Structure

```
├── index.html, fragrances.html, product.html, checkout.html, orders.html, login.html, signup.html
├── Assets/Images/
└── js/
    ├── productData.js   # product data
    ├── cart.js          # cart state + totals (shared)
    ├── favorites.js     # favorites state (shared)
    ├── auth.js          # users + current user (shared)
    ├── orders.js        # orders state (shared)
    ├── script.js        # navbar, dark mode, cart drawer, toast
    └── page scripts     # index, fragrances, productDetail, checkout, ordersPage
```

Shared files hold only data and localStorage logic. They never touch the DOM and never import page files.

## What I Learned

- Splitting shared state into ES modules (`pages -> shared`) and avoiding circular imports
- One `applyFilters()` function: source -> filters -> result -> render
- Event delegation with `closest` and `data-*` attributes
- Form validation and handling `{ success, message }` results
- Order snapshots: orders store the price at purchase time

## Run Locally

ES modules need a server, so use Live Server (VS Code):

1. Clone the repo
2. Open the folder in VS Code
3. Right click `index.html` -> Open with Live Server

## Note

Login/signup is a **demo** using localStorage. Passwords are not secure here and this is for practice only. Real authentication will be built in the Node/Express + MongoDB version.

## Future Improvements

- React version
- Backend with Node, Express and MongoDB
- Real authentication
- Loading and error states with `fetch`
- Free-shipping threshold
- Pre-filled checkout address from past orders

## Author

**Fahad**: [LinkedIn](#) | [Portfolio](#)
