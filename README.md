# Price-Tracker (Expense Tracker)

A simple full‑stack app to track expenses, incomes, and category budgets with a small dashboard UI.

## Features
- Register / Login
- Add expenses (amount, category, description, date)
- Add incomes (amount, source, frequency, date)
- Set monthly budgets per category + summary (spent vs limit)

## Tech
- Frontend: HTML/CSS/Vanilla JS
- Backend: Node.js + Express
- DB: MySQL (via `db.js`)

## Run locally
### 1) Database
- Create a MySQL database and required tables (`users`, `expenses`, `budgets`, `incomes`).
- Update backend DB connection in `backend/db.js`.

### 2) Backend
```bash
cd backend
npm install
node server.js
```

### 3) Frontend
Open `frontend/login.html` in a browser (or serve the `frontend` folder with any static server).

## Notes
- Budget summary endpoint is under `backend/budget.js` (e.g. `GET /budget/summary/:userId`).
