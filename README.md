# 💰 Monetra — Personal Finance & Expense Tracker

<!-- ![Monetra Banner](./src/assets/banner.png) -->

**A modern, responsive personal finance dashboard built with React and Material UI**

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Material UI](https://img.shields.io/badge/MUI-Component_Library-007FFF?style=for-the-badge&logo=mui&logoColor=white)](https://mui.com/)
[![Vitest](https://img.shields.io/badge/Vitest-Tested-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)

---

## 📌 Table of Contents

- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#-project-structure)
- [Pages & Components](#-pages--components)
- [State Management](#️-state-management)
- [Application Navigation](#-application-navigation)
- [Data Persistence](#-data-persistence)
- [Responsive Design](#-responsive-design)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Testing](#-testing)
- [Production Build](#️-production-build)
- [Future Enhancements](#-future-enhancements)
- [Acknowledgements](#-acknowledgements)
- [License](#-license)

---

## 📖 About the Project

**Monetra** is a personal finance management dashboard built with **React** and **Material UI**, designed to help users track income and expenses, manage category-based budgets, and understand their spending habits through interactive charts and reports.

Rather than relying on a backend, Monetra persists everything — transactions, budgets, and theme preference — to the browser's **Local Storage**, making it a fully client-side, practice-friendly demonstration of modern React patterns: Context API for global state, React Hooks throughout, and a component-based architecture tested with **Vitest** and **React Testing Library**.

---

## ✨ Key Features

### 📊 Interactive Dashboard

- Overview of total income, expenses, and available savings
- Dynamic financial summary cards
- Monthly income and expense tracking
- Recent transaction overview
- Interactive charts for visualizing financial activity

### 💳 Transaction Management

- Add, edit, and delete transactions
- Categorize transactions as income or expenses
- Search transactions by title or category
- Filter transactions by type and category
- Sort transactions by date and amount
- Form validation to prevent invalid transaction entries
- Persistent transaction records using Local Storage

### 🎯 Budget Management

- Create personalized spending budgets for different categories
- Edit and delete existing budgets
- Monitor actual spending against allocated budgets
- Visual progress indicators for budget utilization
- Identify remaining budget amounts
- Highlight near-limit and over-budget categories
- Automatically calculate category-wise expenses

### 📈 Reports & Analytics

- Monthly financial summaries
- Income, expenses, and net savings calculations
- Savings rate analysis
- Expense distribution through interactive pie charts
- Income-versus-expense comparison charts
- Category-wise expense breakdown
- Monthly transaction reports
- Export financial reports as CSV files

### 🌙 Theme Customization

- Light and dark theme support
- Dynamic Material UI theme configuration
- Persistent theme preference using Local Storage
- Consistent colors and styling across application components

### 🔔 Notifications & Validation

- Interactive success and error notifications
- Snackbar-based feedback for user actions
- Form validation for transaction entries
- Clear validation messages for invalid inputs

### 📱 Responsive User Interface

- Responsive layouts for desktop, tablet, and mobile devices
- Material UI components and styling
- Organized navigation with a sidebar and application header
- Consistent spacing, typography, and visual hierarchy

### 🧪 Testing & Quality Assurance

- Vitest testing environment
- React Testing Library for component testing
- User Event for simulating user interactions
- Unit tests for financial calculation utilities
- Transaction validation tests
- Theme and Local Storage behavior tests

---

## 📸 Screenshots

<!-- ### 📊 Dashboard Overview -->
<!-- ![Dashboard](./src/assets/screenshots/dashboard.png) -->

<!-- ### 💳 Transactions Management -->
<!-- ![Transactions](./src/assets/screenshots/transactions.png) -->

<!-- ### 🎯 Budget Management -->
<!-- ![Budgets](./src/assets/screenshots/budgets.png) -->

<!-- ### 📈 Reports & Analytics -->
<!-- ![Reports](./src/assets/screenshots/reports.png) -->

<!-- ### 🌙 Dark Mode -->
<!-- ![Dark Mode](./src/assets/screenshots/dark-mode.png) -->

<!-- ### 📱 Responsive Mobile View -->
<!-- ![Mobile](./src/assets/screenshots/mobile.png) -->

_Screenshots coming soon._

---

## 🛠️ Tech Stack

| Technology                | Purpose                              |
| ------------------------- | ------------------------------------ |
| **React**                 | Component-based frontend development |
| **Vite**                  | Development server and build tooling |
| **JavaScript (ES6+)**     | Application logic                    |
| **Material UI (MUI)**     | UI components and styling            |
| **React Router DOM**      | Application navigation and routing   |
| **Recharts**              | Interactive financial charts         |
| **Context API**           | Global application state management  |
| **React Hooks**           | State and lifecycle management       |
| **Local Storage**         | Persistent client-side data          |
| **Vitest**                | Unit and component testing           |
| **React Testing Library** | Component behavior testing           |
| **Jest DOM**              | DOM-specific testing assertions      |

> Note: no `package.json`/lockfile was provided for this project, so exact version numbers aren't listed here — share it and this table can be filled in precisely, the way the Tech Stack tables in your other READMEs are.

---

## 📁 Project Structure

The project follows a modular, feature-based component architecture:

```
Monetra/
│
├── public/
│   └── favicon.ico
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.jsx          → Overall app shell wrapping Header + Sidebar + page content
│   │   │   ├── Header.jsx             → Top app bar
│   │   │   └── Sidebar.jsx            → Navigation (Dashboard, Transactions, Budgets, Reports)
│   │   │
│   │   ├── dashboard/
│   │   │   ├── SummaryCard.jsx        → Income/Expenses/Savings summary card
│   │   │   ├── ExpenseChart.jsx       → Dashboard-level expense visualization
│   │   │   └── RecentTransactions.jsx → Recent transaction list preview
│   │   │
│   │   ├── reports/
│   │   │   ├── ReportSummaryCard.jsx  → Monthly summary figures for the Reports page
│   │   │   ├── ExpenseCategoryChart.jsx → Pie chart of expense distribution by category
│   │   │   └── IncomeExpenseChart.jsx → Income-vs-expense comparison chart
│   │   │
│   │   └── budgets/
│   │       ├── BudgetCard.jsx         → Single budget's progress and status
│   │       └── BudgetDialog.jsx       → Create/edit budget form dialog
│   │
│   ├── context/
│   │   ├── TransactionContext.jsx     → Global transaction state (add/edit/delete, Local Storage sync)
│   │   ├── BudgetContext.jsx          → Global budget state & spend-vs-limit calculations
│   │   ├── ColorModeContext.jsx       → Light/dark theme state, persisted to Local Storage
│   │   └── NotificationContext.jsx    → Snackbar success/error notification state
│   │
│   ├── data/                          → Seed/sample data (if any)
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx              → Overview page (summary cards, recent transactions, charts)
│   │   ├── Transactions.jsx           → Transaction list, search, filter, sort, add/edit/delete
│   │   ├── Budgets.jsx                → Budget list and management
│   │   └── Reports.jsx                → Monthly reports, analytics, CSV export
│   │
│   ├── test/
│   │   └── setup.js                   → Vitest global setup (jest-dom matchers, cleanup)
│   │
│   ├── utils/
│   │   ├── finance.js                 → Financial calculation helpers (totals, savings rate, etc.)
│   │   ├── finance.test.js            → Unit tests for finance.js
│   │   ├── transactionValidation.js   → Transaction form validation logic
│   │   └── transactionValidation.test.js → Unit tests for validation logic
│   │
│   ├── App.jsx                        → Root component & route definitions
│   └── main.jsx                       → React DOM entry point
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

> _Note: this reflects the intended organization of the application — adjust filenames and folders to match your final repository if they've drifted since._

---

## 📄 Pages & Components

### `App.jsx` / `AppLayout.jsx`

- `App.jsx` sets up routing between Dashboard, Transactions, Budgets, and Reports
- `AppLayout.jsx` wraps every page with the persistent `Header` and `Sidebar`

### `Dashboard.jsx`

- Renders `SummaryCard` components for income, expenses, and savings
- Shows `RecentTransactions` and an `ExpenseChart` overview

### `Transactions.jsx`

- Lists all transactions sourced from `TransactionContext`
- Provides search (by title/category), filtering (by type/category), and sorting (by date/amount)
- Add/edit/delete transactions through a validated form (`transactionValidation.js`)

### `Budgets.jsx`

- Lists `BudgetCard` components, each showing spend-vs-limit progress for a category
- `BudgetDialog` handles creating and editing budgets

### `Reports.jsx`

- `ReportSummaryCard` — monthly income/expense/savings summary
- `ExpenseCategoryChart` — pie chart of category-wise spending
- `IncomeExpenseChart` — income vs. expense comparison over time
- CSV export of the current report

---

## 🗂️ State Management

Monetra uses **React's Context API** (no external state library) to share state across the app:

| Context               | Responsibility                                                                   |
| --------------------- | -------------------------------------------------------------------------------- |
| `TransactionContext`  | Transaction CRUD, and syncing the transaction list to Local Storage              |
| `BudgetContext`       | Budget CRUD, and calculating actual spend against each budget's limit            |
| `ColorModeContext`    | Light/dark theme toggle, persisted to Local Storage, feeds MUI's `ThemeProvider` |
| `NotificationContext` | Snackbar-based success/error notifications for user actions                      |

Each context exposes its state and update functions via a custom hook (e.g. `useTransactions()`, `useBudgets()`), consumed directly by the pages and components that need them — avoiding prop drilling across the Dashboard, Transactions, Budgets, and Reports pages.

---

## 🧭 Application Navigation

Monetra is organized into four primary sections:

| Section          | Description                                        |
| ---------------- | -------------------------------------------------- |
| **Dashboard**    | Financial overview, summaries, and recent activity |
| **Transactions** | Manage, search, filter, and sort transactions      |
| **Budgets**      | Create and monitor category-based budgets          |
| **Reports**      | Analyze financial performance and export reports   |

---

## 💾 Data Persistence

Monetra uses the browser's **Local Storage** to retain user data between page reloads. The application stores:

- Transaction records
- Budget configurations
- Theme preference
  This lets the application maintain its state without requiring a backend server or database.

> **Note:** Local Storage is browser-specific and is not a cloud synchronization solution. Clearing browser data may remove locally stored records.

---

## 📱 Responsive Design

Monetra is fully responsive and optimized for:

- 💻 Desktop
- 💼 Laptop
- 📱 Tablet
- 📲 Mobile Devices
  The layout adapts via Material UI's responsive components and breakpoints, with the sidebar and header reflowing for smaller screens.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js**
- **npm**
- **Git**

### Installation

```bash
# 1. Clone the repository
git clone YOUR_REPOSITORY_URL

# 2. Navigate into the project directory
cd Monetra

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Vite will start the development server — open the local URL printed in your terminal to access Monetra.

---

## 📜 Available Scripts

| Script                  | Description                              |
| ----------------------- | ---------------------------------------- |
| `npm run dev`           | Starts the Vite development server       |
| `npm test`              | Runs the Vitest test suite in watch mode |
| `npm run test:run`      | Runs the test suite once                 |
| `npm run test:coverage` | Runs tests with a coverage report        |
| `npm run lint`          | Runs ESLint for code quality checks      |
| `npm run build`         | Builds an optimized production bundle    |
| `npm run preview`       | Previews the production build locally    |

---

## 🧪 Testing

Monetra uses **Vitest** and **React Testing Library** to test application logic and component behavior, covering financial calculation utilities (`finance.js`), transaction validation (`transactionValidation.js`), and theme/Local Storage behavior.

### Run tests in watch mode

```bash
npm test
```

### Run tests once

```bash
npm run test:run
```

### Run tests with coverage

```bash
npm run test:coverage
```

If coverage support hasn't been installed yet, add the matching provider:

```bash
npm install -D @vitest/coverage-v8
```

### Run ESLint

```bash
npm run lint
```

---

## 🏗️ Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The generated production files will be available inside the `dist/` directory.

---

## 🔮 Future Enhancements

- [ ] Backend/API integration with a real database (move beyond Local Storage)
- [ ] User authentication & multi-device sync
- [ ] Recurring transactions (subscriptions, bills)
- [ ] Multi-currency support
- [ ] Custom budget periods (weekly/quarterly/yearly)
- [ ] Export reports as PDF alongside CSV
- [ ] Shared/household budgets with multiple users
- [ ] Bank/account import (CSV or API-based)

---

## 🙌 Acknowledgements

- UI components and theming powered by [Material UI (MUI)](https://mui.com/)
- Charts powered by [Recharts](https://recharts.org/)
- Testing powered by [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- Built and developed as a practice project exploring personal finance app UX and React state management patterns

---

## 📃 License

This project is open source and available under the MIT License.

---

**Built with ❤️ using React & Material UI**

_💰 Monetra — Practice project exploring personal finance dashboards and React state management_
