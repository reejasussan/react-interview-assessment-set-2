import { useMemo, useState } from 'react';
import { INITIAL_EMPLOYEES } from './employeeData.js';
import EmployeeFilters from './EmployeeFilters.jsx';
import EmployeeForm from './EmployeeForm.jsx';
import EmployeeTable from './EmployeeTable.jsx';
import './employees.css';

function createEmployeeId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `emp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function EmployeeDirectory() {
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('all');
  const [status, setStatus] = useState('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [notice, setNotice] = useState('');

  const hasActiveFilters =
    search.trim() !== '' || department !== 'all' || status !== 'all';

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase();
    return employees.filter((employee) => {
      const matchesQuery =
        query === '' ||
        employee.fullName.toLowerCase().includes(query) ||
        employee.email.toLowerCase().includes(query);
      const matchesDepartment =
        department === 'all' || employee.department === department;
      const matchesStatus = status === 'all' || employee.status === status;

      return matchesQuery && matchesDepartment && matchesStatus;
    });
  }, [employees, search, department, status]);

  function handleResetFilters() {
    setSearch('');
    setDepartment('all');
    setStatus('all');
  }

  function handleOpenAdd() {
    setEditingEmployee(null);
    setPendingDeleteId(null);
    setIsFormOpen(true);
    setNotice('');
  }

  function handleOpenEdit(employee) {
    setEditingEmployee(employee);
    setPendingDeleteId(null);
    setIsFormOpen(true);
    setNotice('');
  }

  function handleCancelForm() {
    setIsFormOpen(false);
    setEditingEmployee(null);
  }

  function handleSaveEmployee(payload) {
    if (editingEmployee) {
      setEmployees((prev) =>
        prev.map((employee) =>
          employee.id === editingEmployee.id
            ? { ...employee, ...payload }
            : employee
        )
      );
      setNotice(`Updated ${payload.fullName}.`);
    } else {
      const newEmployee = { id: createEmployeeId(), ...payload };
      setEmployees((prev) => [newEmployee, ...prev]);
      setNotice(`Added ${payload.fullName}.`);
    }
    setIsFormOpen(false);
    setEditingEmployee(null);
  }

  function handleConfirmDelete(id) {
    const target = employees.find((employee) => employee.id === id);
    setEmployees((prev) => prev.filter((employee) => employee.id !== id));
    setPendingDeleteId(null);
    if (editingEmployee?.id === id) {
      setEditingEmployee(null);
      setIsFormOpen(false);
    }
    if (target) {
      setNotice(`Deleted ${target.fullName}.`);
    }
  }

  return (
    <section className="panel emp-page" aria-labelledby="employee-directory-title">
      <div className="emp-header">
        <div>
          <h2 id="employee-directory-title">Employee Directory</h2>
          <p className="muted">
            Showing {filteredEmployees.length} of {employees.length} employees
          </p>
        </div>
        <button
          type="button"
          className="btn btn--primary"
          onClick={handleOpenAdd}
        >
          + Add employee
        </button>
      </div>

      {notice && (
        <p className="emp-notice" role="status" aria-live="polite">
          {notice}
        </p>
      )}

      {isFormOpen && (
        <EmployeeForm
          key={editingEmployee?.id ?? 'new'}
          initialEmployee={editingEmployee}
          existingEmployees={employees}
          onSave={handleSaveEmployee}
          onCancel={handleCancelForm}
        />
      )}

      <EmployeeFilters
        search={search}
        department={department}
        status={status}
        hasActiveFilters={hasActiveFilters}
        onSearchChange={setSearch}
        onDepartmentChange={setDepartment}
        onStatusChange={setStatus}
        onReset={handleResetFilters}
      />

      {filteredEmployees.length === 0 ? (
        <div className="emp-empty">
          <p>
            {employees.length === 0
              ? 'No employees in the directory yet.'
              : 'No employees match the current search and filter criteria.'}
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              className="btn btn--secondary"
              onClick={handleResetFilters}
            >
              Clear filters
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--primary"
              onClick={handleOpenAdd}
            >
              Add your first employee
            </button>
          )}
        </div>
      ) : (
        <EmployeeTable
          employees={filteredEmployees}
          pendingDeleteId={pendingDeleteId}
          onEdit={handleOpenEdit}
          onRequestDelete={setPendingDeleteId}
          onConfirmDelete={handleConfirmDelete}
          onCancelDelete={() => setPendingDeleteId(null)}
        />
      )}
    </section>
  );
}
