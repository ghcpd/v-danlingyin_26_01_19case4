# Personal Expense Tracker (Lite)

A simple single-page application to track personal expenses. Built with React and Vite.

## Features

- Add a new expense with title and amount
- Display a list of all added expenses
- Display total expense amount (sum of all expenses)
- Expense list and total update immediately after adding a new expense
- Data stored in memory only (no persistence after page refresh)

## Prerequisites

- Node.js (version 16 or higher recommended)
- npm or yarn

## Setup Instructions

1. Navigate to the project directory:
   ```bash
   cd expense-tracker
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit the URL shown in the terminal (typically `http://localhost:5173`)

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally

## Project Structure

```
expense-tracker/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    └── components/
        ├── ExpenseForm.jsx
        ├── ExpenseList.jsx
        └── TotalAmount.jsx
```

## Technology Stack

- React 18
- Vite 5
- CSS (vanilla)

## Notes

- Data is stored in memory only and will be lost on page refresh
- No editing or deleting of expenses is supported (as per specification)
