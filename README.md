# Dabang Dashboard

A modern, interactive admin dashboard built with React.

## Project Setup

1. **Clone the repo**
   ```bash
   git clone <repo-url>
   cd dabang-dasboard
   ```

2. **Use Node.js v22.12+** (required by Vite 8)
   ```bash
   nvm use 22.12.0
   ```

3. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

4. **Start the dev server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## Features

- **Sidebar Navigation** — 7 pages (Dashboard, Leaderboard, Order, Products, Sales Report, Messages, Settings) with client-side routing using React Router
- **Dashboard Page** — Displays Today's Sales stats, Visitor Insights, Total Revenue, Customer Satisfaction, Target vs Reality, Top Products, Sales Mapping (world map), and Volume vs Service charts
- **Interactive Charts** — All chart legends are clickable to show/hide individual data series
- **Language Selector** — Switch between English, French, and Spanish from the header
- **Profile Dropdown** — Quick access to My Profile, Settings, and Sign Out
- **Sign In / Sign Out** — Signing out redirects to a sign-in page; signing in restores the dashboard
- **Coming Soon Pages** — Non-dashboard pages show a placeholder with a "Notify Me" button and snackbar notification
- **Responsive Sidebar** — Fixed sidebar with active page highlighting and a Pro upgrade card

## Tech Stack

- React 19 + Vite 8
- Tailwind CSS v4
- Recharts (charts and graphs)
- React Router DOM (routing)
- React Simple Maps (world map)
- React Icons (Material Design icons)

## Assumptions & Decisions

- **Tailwind + plain CSS** — Used a mix of both; Tailwind for utilities and layout, plain CSS for component-specific styling
- **Static data** — All chart and sales data is hardcoded since there's no backend; easy to swap with API calls later
- **Authentication is simulated** — Sign in/out toggles a local state flag; no real auth service is connected
- **`--legacy-peer-deps`** — Required during install because `react-simple-maps` doesn't officially support React 19 yet, but works fine in practice
- **Coming Soon pages** — Sidebar pages other than Dashboard show a placeholder instead of empty screens
- **Node.js 22.12+** — Vite 8 requires this version; use `nvm` to switch if needed
