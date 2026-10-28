# StoreHub - React + Vite + Bootstrap Product Explorer

A modern React web application built with **React 19**, **Vite**, **Bootstrap 5**, and **React Router 7**, implementing a responsive split-view master-detail pattern with dynamic routing and live data from the FakeStore API.

---

## 🌟 Key Features & Requirements

1. **Vite + React Core**:
   - Fast hot-module-reloading development with Vite 8.
   - Built exclusively with **React** and **Bootstrap 5** (as requested).

2. **React Routing & Navigation Bar**:
   - Modern Bootstrap navbar with active state indication via `NavLink`.
   - Links for **Products** (`/products`) and **About & Architecture** (`/about`).
   - Seamless routing with automatic redirection from `/` to `/products`.

3. **Master-Detail Split View (Half-Page Layout)**:
   - **Left Half (`col-12 col-lg-6 col-xl-7`)**:
     - Product cards arranged in 3 responsive columns / rows.
     - Live data fetched from `https://fakestoreapi.com/products`.
     - Filter by categories (*Men's Clothing*, *Women's Clothing*, *Jewelery*, *Electronics*).
     - Search by title or category.
     - Sort by price (low to high, high to low) and rating.
     - Visual indicator and highlighted border on whichever product card is currently selected.
   - **Right Half (`col-12 col-lg-6 col-xl-5`)**:
     - Dedicated sticky panel reserved for the product details component.
     - Displays an empty placeholder state (`ProductPlaceholder`) when no product is selected (at `/products`).

4. **Dynamic URL Routing (`/products/:id`)**:
   - Clicking any product card dynamically navigates to `/products/${id}` (e.g. `/products/1`, `/products/2`, etc.).
   - Loads the exact product data via `useParams()` from `https://fakestoreapi.com/products/${id}`.
   - Shows high-resolution image, category badge, rating reviews, price with discount tag, detailed description, value assurances (Free delivery, 30d returns, authentic), and quantity selector.

5. **Back Button (State Reset)**:
   - Located at the top of the product details panel.
   - Clicking **Back** triggers `navigate('/products')`.
   - Dynamically resets the URL to `/products` and returns the details section to its empty placeholder state.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) or the port indicated in your terminal.

### 3. Build for Production
```bash
npm run build
```

---

## 📁 File Structure

```
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Responsive Bootstrap navbar with NavLink
│   │   ├── ProductCard.jsx         # Card component with active border & rating
│   │   ├── ProductDetail.jsx       # Details panel with Back button and live fetch
│   │   ├── ProductPlaceholder.jsx  # Empty state shown when no product is selected
│   │   └── Footer.jsx              # Footer with tech stack info
│   ├── pages/
│   │   ├── ProductsPage.jsx        # Master-detail split page with search & filters
│   │   ├── AboutPage.jsx           # Architectural overview of routes and concepts
│   │   └── NotFoundPage.jsx        # 404 handler
│   ├── utils/
│   │   └── categoryHelper.js       # Category badges and currency formatting
│   ├── App.jsx                     # Route definitions (nested /products and /products/:id)
│   ├── main.jsx                    # Root entrypoint with BrowserRouter and Bootstrap
│   └── index.css                   # Custom styles, card hover effects, and transitions
├── package.json
└── vite.config.js
```
