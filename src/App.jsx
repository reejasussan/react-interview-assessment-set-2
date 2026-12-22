import { NavLink, Route, Routes } from 'react-router-dom';
import EmployeeDirectory from './features/employees/EmployeeDirectory.jsx';

const features = [
  {
    id: 'q1',
    path: '/employees',
    label: 'Q1: Employee Directory',
    branch: 'feature/q1-employee-directory',
    summary: 'Browse, search, filter, add, edit, and delete employee records.',
  },
  {
    id: 'q2',
    path: '/registration',
    label: 'Q2: Registration Form',
    branch: 'feature/q2-multistep-form',
    summary: 'Multi-step onboarding form with per-step validation and review.',
  },
  {
    id: 'q3',
    path: '/kanban',
    label: 'Q3: Kanban Board',
    branch: 'feature/q3-kanban-board',
    summary: 'Track tasks across Backlog, In Progress, and Done columns.',
  },
  {
    id: 'q4',
    path: '/dashboard',
    label: 'Q4: Analytics Dashboard',
    branch: 'feature/q4-analytics-dashboard',
    summary: 'Async summary metrics and activity feed with date filters and retry.',
  },
  {
    id: 'q5',
    path: '/notifications',
    label: 'Q5: Notification Center',
    branch: 'feature/q5-notification-center',
    summary: 'Filterable notifications with read/unread state and localStorage persistence.',
  },
];

function HomePage() {
  return (
    <section className="card-grid" aria-label="Assessment features">
      {features.map((feature) => (
        <article key={feature.id} className="card">
          <h2>{feature.label}</h2>
          <p>{feature.summary}</p>
          <p className="muted">
            Branch: <code>{feature.branch}</code>
          </p>
          <NavLink className="btn-link" to={feature.path}>
            Open feature
          </NavLink>
        </article>
      ))}
    </section>
  );
}

function FeaturePlaceholder({ feature }) {
  return (
    <section className="panel">
      <h2>{feature.label}</h2>
      <p>{feature.summary}</p>
      <p className="muted">
        To be implemented on branch <code>{feature.branch}</code>.
      </p>
    </section>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__inner">
          <NavLink to="/" className="brand">
            <h1>React Interview Assessment</h1>
          </NavLink>
          <nav className="app-nav" aria-label="Primary">
            {features.map((feature) => (
              <NavLink
                key={feature.id}
                to={feature.path}
                className={({ isActive }) =>
                  isActive ? 'nav-link nav-link--active' : 'nav-link'
                }
              >
                {feature.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/employees" element={<EmployeeDirectory />} />
          {features
            .filter((feature) => feature.path !== '/employees')
            .map((feature) => (
              <Route
                key={feature.id}
                path={feature.path}
                element={<FeaturePlaceholder feature={feature} />}
              />
            ))}
        </Routes>
      </main>
    </div>
  );
}
