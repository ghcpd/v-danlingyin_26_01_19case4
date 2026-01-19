# Personal Expense Tracker (Lite)

A simple, single-page expense tracking application that allows users to add expenses and view the total amount.

## Features

- Add new expenses with a title and amount
- View a list of all added expenses
- Automatically calculated total expense amount
- In-memory data storage (no persistence)

## Technology Stack

- React 18
- Vite (build tool)
- CSS3

## Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Setup Instructions

1. Navigate to the project directory:
```bash
cd expense-tracker
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Usage

1. Enter an expense title in the "Title" field
2. Enter the expense amount in the "Amount" field
3. Click "Add Expense" to add the expense to the list
4. The expense will appear in the list below
5. The total expense amount will update automatically

## Notes

- Data is stored in memory only and will be lost on page refresh
- No editing or deleting functionality
- Amounts are displayed with 2 decimal places
