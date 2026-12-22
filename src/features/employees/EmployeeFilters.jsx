import { DEPARTMENTS, STATUS_OPTIONS } from './employeeData.js';

export default function EmployeeFilters({
  search,
  department,
  status,
  hasActiveFilters,
  onSearchChange,
  onDepartmentChange,
  onStatusChange,
  onReset,
}) {
  return (
    <div className="emp-filters" role="search" aria-label="Filter employees">
      <div className="emp-field">
        <label htmlFor="employee-search">Search</label>
        <input
          id="employee-search"
          type="search"
          placeholder="Search by name or email..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="emp-field">
        <label htmlFor="employee-department-filter">Department</label>
        <select
          id="employee-department-filter"
          value={department}
          onChange={(event) => onDepartmentChange(event.target.value)}
        >
          <option value="all">All departments</option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <div className="emp-field">
        <label htmlFor="employee-status-filter">Status</label>
        <select
          id="employee-status-filter"
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          <option value="all">All statuses</option>
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="emp-filters__actions">
        <button
          type="button"
          className="btn btn--secondary"
          onClick={onReset}
          disabled={!hasActiveFilters}
        >
          Reset filters
        </button>
      </div>
    </div>
  );
}
