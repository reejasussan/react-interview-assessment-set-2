# React Frontend Interview Assessment — Set 2

Practical React 18+ (JavaScript, Vite) assessment containing five features, each built on its own branch, reviewed via pull request, tested with Vitest and React Testing Library, and merged into `main`.

## Setup

> On Windows PowerShell, if `npm.ps1` is blocked by execution policy, use `npm.cmd` instead of `npm`.

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Create a production build
- `npm run preview` — Preview the production build locally
- `npm test` — Run automated tests once with Vitest
- `npm run test:watch` — Run tests in watch mode

## Project Structure

```text
react-interview-assessment-set-2/
├── public/
├── src/
│   ├── components/         # Shared UI components
│   ├── features/
│   │   ├── employees/      # Q1 — Employee Directory
│   │   ├── registration/   # Q2 — Multi-step Registration Form
│   │   ├── kanban/         # Q3 — Kanban Board
│   │   ├── dashboard/      # Q4 — Analytics Dashboard
│   │   └── notifications/  # Q5 — Notification Center
│   ├── hooks/              # Shared custom hooks
│   ├── services/           # API / mock service layer
│   ├── utils/              # Validation and helper utilities
│   ├── tests/              # Test setup and shared helpers
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Feature Tracking

| # | Question | Pull request link |
| --- | --- | --- |
| 1 | Employee Directory | |
| 2 | Multi-step Registration Form | |
| 3 | Kanban Board | |
| 4 | Analytics Dashboard | |
| 5 | Notification Center | |

**Demo video:** [Add YouTube Unlisted link]
