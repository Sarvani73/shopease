# ShopEase — MERN E-commerce Platform

A full-stack e-commerce app built with MongoDB, Express, React (Vite), and Node.js.
Users can browse products, add to cart, check out (demo — no real payment), and view
order history. Admins can manage products and view all orders.

## Features
- JWT authentication (signup/login)
- Product catalog with search + category filter
- Shopping cart (persisted in browser storage)
- Checkout that creates a real order in the database
- Order history for logged-in users
- Admin panel: add/edit/delete products, view all orders

## Tech Stack
- **Frontend:** React (Vite), React Router, Tailwind CSS, Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB (use MongoDB Atlas — free cloud tier, no local install needed)
- **Auth:** JWT + bcrypt password hashing

---

## Setup on a Chromebook (Linux/Crostini)

You already have Node.js and VS Code set up in your Linux container, so you don't need
anything extra beyond what's below. Running MongoDB *locally* on a Chromebook is heavy
on resources, so this project is set up to use **MongoDB Atlas** (free cloud database)
instead — no local MongoDB install required.

### 1. Get a free MongoDB Atlas connection string
1. Go to https://www.mongodb.com/cloud/atlas/register and create a free account.
2. Create a free "M0" cluster (takes a couple of minutes to spin up).
3. Under **Database Access**, create a database user with a username/password.
4. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) — fine for a student project.
5. Click **Connect → Drivers**, copy the connection string. It looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/shopease?retryWrites=true&w=majority`

### 2. Backend setup
```bash
cd shopease/backend
cp .env.example .env
# open .env in VS Code and paste your MongoDB URI + a random JWT secret
npm install
node seed.js        # populates sample products + an admin account
npm run dev          # starts the API on http://localhost:5000
```

Admin login after seeding: `admin@shopease.com` / `admin123`

### 3. Frontend setup (open a second terminal)
```bash
cd shopease/frontend
npm install
npm run dev          # starts the React app, usually on http://localhost:5173
```

Open the printed `localhost` URL in Chrome. The frontend automatically proxies
`/api` requests to the backend, so both servers need to be running at the same time.

### 4. Using it
- Visit the site, sign up as a normal user, browse products, add to cart, and check out.
- Log in as `admin@shopease.com` to see the **Admin** link in the navbar — manage products and view all orders there.

---

## Project Structure
```
shopease/
├── backend/
│   ├── config/db.js          # MongoDB connection
│   ├── models/                # User, Product, Order schemas
│   ├── routes/                # auth, products, orders REST APIs
│   ├── middleware/auth.js     # JWT verification + admin check
│   ├── seed.js                 # sample data loader
│   └── server.js               # Express app entry point
└── frontend/
    └── src/
        ├── pages/              # ProductList, ProductDetail, Cart, Checkout, Login, Signup, Orders, Admin
        ├── components/         # Navbar, ProductCard
        ├── context/             # AuthContext, CartContext
        └── api.js               # axios instance with JWT header
```

## Notes
- Checkout is a demo — clicking "Place Order" saves the order to the database but does not process real payment.
- Cart is stored in the browser (localStorage), not the database — this keeps the project simpler while still being fully functional.
