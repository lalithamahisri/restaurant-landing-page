# LUNA — Modern Luxury Restaurant Landing Page (Phase 1)

A responsive, high-end fine dining restaurant web application built with a modern React frontend and a Node.js/Express REST API backed by MongoDB Atlas.

---

## 🌟 Highlights & Features

- **Cinematic Visual Hierarchy**: Warm ivory/cream, deep charcoal, muted gold/bronze accents, and bespoke typography (`Playfair Display` + `Plus Jakarta Sans`).
- **Dynamic A La Carte Menu**: Live-fetched from MongoDB Atlas with category filtering, search, veg/non-veg indicator, and price sorting.
- **Chef's Signatures**: Highlights top guest favorites directly from the database.
- **Real-Time Table Availability & Booking Engine**:
  - Live checks database capacity against confirmed bookings for requested date, time, and guest count.
  - Displays instant visual feedback (🟢 Available / 🔴 Fully Booked).
  - Offers nearby alternative time slots if a slot is fully booked.
  - Multi-step guest confirmation generating unique reservation codes (`RS48291`).
- **Dynamic Customer Reviews & Guest Reflections**:
  - Breakdown distribution across food, service, ambience, and value.
  - Framer Motion-powered interactive carousel with pagination.
  - "Write a Review" modal with guest star ratings and instant live updates.
- **Asymmetric Visual Gallery**: Fullscreen Lightbox with keyboard navigation (Esc, Arrow Left, Arrow Right).
- **Responsive & Accessible**: Optimized for mobile (360px–390px), tablets (768px–1024px), and desktop displays (1280px–1440px+).

---

## 🏗️ Architecture & Project Structure

```
project/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── SignatureDishes.jsx
│   │   │   ├── Menu.jsx
│   │   │   ├── MenuCard.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Chef.jsx
│   │   │   ├── Gallery.jsx
│   │   │   ├── Lightbox.jsx
│   │   │   ├── Reviews.jsx
│   │   │   ├── ReviewForm.jsx
│   │   │   ├── Reservation.jsx
│   │   │   ├── ReservationForm.jsx
│   │   │   ├── ReservationSuccess.jsx
│   │   │   ├── Location.jsx
│   │   │   ├── FinalCTA.jsx
│   │   │   └── Footer.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── .env
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── MenuItem.js
│   │   ├── Reservation.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── menuRoutes.js
│   │   ├── reservationRoutes.js
│   │   └── reviewRoutes.js
│   ├── controllers/
│   │   ├── menuController.js
│   │   ├── reservationController.js
│   │   └── reviewController.js
│   ├── seeds/
│   │   └── seedData.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Backend Setup

```bash
cd backend
npm install

# Configure backend/.env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/luna_restaurant?retryWrites=true&w=majority
RESTAURANT_CAPACITY_PER_SLOT=8

# Seed database with 25+ luxury menu items and guest reviews
npm run seed

# Start the Express server
npm start
```

### 2. Frontend Setup

```bash
cd frontend
npm install

# Start Vite development server
npm run dev

# Or build production bundle
npm run build
```

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/menu` | Fetch all available menu items (supports query filters) |
| `GET` | `/api/menu/:id` | Fetch specific menu item |
| `GET` | `/api/reviews` | Fetch reviews with overall statistics |
| `POST` | `/api/reviews` | Submit a new guest review |
| `GET` | `/api/reservations/availability` | Verify table availability for date/time/guests |
| `POST` | `/api/reservations` | Book table and generate reservation code |
| `GET` | `/api/reservations/:id` | Fetch reservation details by ID |
