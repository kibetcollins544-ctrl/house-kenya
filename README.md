# NyumbaHub

A property management and rental listing app for Kenya, built with React, Vite, and a simple Express backend.

## Features

- Landing page with featured and latest properties
- Property details pages with tenant application flow
- User authentication with register/login
- Admin dashboard for creating properties and viewing applications
- Backend API for properties, authentication, and application management

## Project structure

- `src/` — React frontend
- `backend/` — Express API server
- `dist/` — Vite production build output

## Getting started

### 1. Install dependencies

```bash
npm install
cd backend
npm install
```

### 2. Run backend

```bash
cd backend
npm start
```

The backend runs on `http://localhost:5000`.

### 3. Run frontend

```bash
cd ..
npm run dev
```

The frontend runs on `http://localhost:3000`.

## Testing

```bash
npm test -- --run
```

## Notes

- The admin dashboard is protected and requires an admin user.
- User registration supports `tenant` or `admin` roles.
- Property and application data are stored in JSON files inside `backend/`.

## GitHub

Repository: https://github.com/kibetcollins544-ctrl/house-kenya
