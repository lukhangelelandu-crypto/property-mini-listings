# 🏡 Homes & Beyond Property Mini Listings

A modern Vue.js single‑page application prototype for **Homes & Beyond**, a Cape Town real‑estate startup focused on short‑term rentals.  
This app showcases curated property listings with search, sort, favourites, and interactive filters to simulate a real property‑finder interface.

---

## 🚀 Features
- Dynamic property listings rendered from local data (`properties.js`).
- **Search bar** to filter by title or location.
- **Sort toggle** for price (Low → High / High → Low).
- Property cards display **title, price, location, type, and image**.
- **“Not Available” badge + grayscale effect** for unavailable properties.
- Responsive grid layout for desktop and mobile.
- **Bookmark/Favourite** option for listings with persistence in localStorage.
- Header with brand name and **dynamic property count**.

---

## 📂 Project Structure
property-mini-listings/
 ├── public/
 │    └── index.html
 ├── src/
 │    ├── assets/
 │    │    ├── cozy-studio.jpg
 │    │    ├── sea-view.jpg
 │    │    ├── luxury-villa.jpg
 │    │    └── main.css
 │    ├── components/
 │    │    └── PropertyCard.vue
 │    ├── data/
 │    │    └── properties.js
 │    ├── App.vue
 │    └── main.js
 ├── .gitignore
 ├── package.json
 ├── package-lock.json
 ├── vite.config.js
 └── README.md

---

## 🛠️ Installation & Run Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/property-mini-listings.git
   cd property-mini-listings
