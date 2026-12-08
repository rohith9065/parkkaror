# ParkKaror

A parking rental web app. Drivers find and book nearby parking; owners list their spaces, get paid, and scan a QR ticket to let drivers in.

**Stack:** React + Vite, Leaflet (maps), Express, MySQL, Razorpay.

## Project layout

```
├── src/
│   ├── pages/         # one screen per file (+ its CSS)
│   ├── components/    # shared UI pieces
│   ├── services/      # API calls (bookings, parking) and dev OTP
│   ├── hooks/
│   └── utils/
├── backend/
│   ├── server.js      # Express API
│   ├── db/schema.sql  # full database schema
│   └── scripts/       # DB setup and migrations
└── index.html
```

## Getting started

You need Node 18+ and a MySQL server.

### 1. Database and API

```bash
cd backend
npm install
cp .env.example .env      # fill in DB and Razorpay credentials
npm run setup-db          # creates the database and tables
npm run migrate           # adds payment/owner columns (safe to re-run)
npm run dev               # API on http://localhost:5000
```

### 2. Web app

```bash
npm install
cp .env.example .env      # only needed if the API isn't on localhost:5000
npm run dev               # http://localhost:5173
```

`npm run build` creates a production build in `dist/`.

## How it works

1. Log in with your phone number. In development the OTP is shown in a browser alert; no SMS is sent.
2. **Drivers** pick a spot on the map, choose a time slot, and pay with Razorpay (or manual UPI).
3. After payment a QR ticket is issued.
4. **Owners** add spaces with photos from the dashboard, track bookings and earnings, and scan the driver's QR at entry. Entry is allowed from 15 minutes before the booking until 60 minutes after it ends.

## Environment variables

| Where | Variable | Purpose |
| --- | --- | --- |
| root `.env` | `VITE_API_URL` | API base URL (default `http://localhost:5000/api`) |
| `backend/.env` | `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | MySQL connection |
| `backend/.env` | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Payments (use test keys locally) |
| `backend/.env` | `PORT` | API port (default 5000) |
