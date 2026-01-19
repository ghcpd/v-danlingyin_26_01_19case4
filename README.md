# Personal Expense Tracker (Lite)

A single-page in-memory expense tracker that lets you add expenses (title + amount), shows the running list, and keeps the total up to date instantly. No persistence, editing, or deletion per the spec.

## Requirements

- Node.js 18+ recommended

## Setup

```bash
npm install
```

## Run (dev)

```bash
npm run dev
```

Vite will print a local URL (usually http://localhost:5173). Open it in the browser.

## Build (optional)

```bash
npm run build
npm run preview
```

## Project Structure

- package.json — dependencies and scripts (Vite)
- index.html — entry HTML and font includes
- src/main.js — SPA logic and rendering
- src/style.css — styling and layout
- README.md — this file with instructions

## Notes

- Data is kept only in memory; refreshing the page clears everything.
- No editing or deleting expenses by design.
- Total updates automatically whenever a new expense is added.
