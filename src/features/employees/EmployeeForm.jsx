import { useState } from 'react';
import { validateEmployee } from '../../utils/validation.js';
import { DEPARTMENTS, STATUS_OPTIONS } from './employeeData.js';

const EMPTY_VALUES = {
  fullName: '',
  email: '',
  department: '',
  jobTitle: '',
  status: 'active',
};

export default function EmployeeForm({
  initialEmployee = null,
  existingEmployees = [],
  onSave,
  onCancel,
}) {
  const isEditing = Boolean(initialEmployee);
  const [values, setValues] = useState(
    initialEmployee
      ? {
          fullName: initialEmployee.fullName,
          email: initialEmployee.email,
          department: initialEmployee.department,
          jobTitle: initialEmployee.jobTitle,
          status: initialEmployee.status,
        }
      : EMPTY_VALUES
  );
  const [errors, setErrors] = useState({});

  function handleChange(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateEmployee(
      values,
      existingEmployees,
      initialEmployee?.id ?? null
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      department: values.department.trim(),
      jobTitle: values.jobTitle.trim(),
      status: values.status,
    });
  }

  return (
    <form className="emp-form" onSubmit={handleSubmit} noValidate>
      <div className="emp-form__header">
        <h3>{isEditing ? 'Edit employee' : 'Add employee'}</h3>
      </div>

      <div className="emp-form__grid">
        <div className="emp-field">
          <label htmlFor="emp-fullName">Full name</label>
          <input
            id="emp-fullName"
            type="text"
            value={values.fullName}
            onChange={(event) => handleChange('fullName', event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'emp-fullName-error' : undefined}
          />
          {errors.fullName && (
            <span id="emp-fullName-error" className="emp-error" role="alert">
              {errors.fullName}
            </span>
          )}
        </div>

        <div className="emp-field">
          <label htmlFor="emp-email">Email</label>
          <input
            id="emp-email"
            type="email"
            value={values.email}
            onChange={(event) => handleChange('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'emp-email-error' : undefined}
          />
          {errors.email && (
            <span id="emp-email-error" className="emp-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="emp-field">
          <label htmlFor="emp-department">Department</label>
          <select
            id="emp-department"
            value={values.department}
            onChange={(event) => handleChange('department', event.target.value)}
            aria-invalid={Boolean(errors.department)}
            aria-describedby={errors.department ? 'emp-department-error' : undefined}
          >
            <option value="">Select department</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && (
            <span id="emp-department-error" className="emp-error" role="alert">
              {errors.department}
            </span>
          )}
        </div>

        <div className="emp-field">
          <label htmlFor="emp-jobTitle">Job title</label>
          <input
            id="emp-jobTitle"
            type="text"
            value={values.jobTitle}
            onChange={(event) => handleChange('jobTitle', event.target.value)}
            aria-invalid={Boolean(errors.jobTitle)}
            aria-describedby={errors.jobTitle ? 'emp-jobTitle-error' : undefined}
          />
          {errors.jobTitle && (
            <span id="emp-jobTitle-error" className="emp-error" role="alert">
              {errors.jobTitle}
            </span>
          )}
        </div>

        <div className="emp-field">
          <label htmlFor="emp-status">Status</label>
          <select
            id="emp-status"
            value={values.status}
            onChange={(event) => handleChange('status', event.target.value)}
            aria-invalid={Boolean(errors.status)}
            aria-describedby={errors.status ? 'emp-status-error' : undefined}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.status && (
            <span id="emp-status-error" className="emp-error" role="alert">
              {errors.status}
            </span>
          )}
        </div>
      </div>

      <div className="emp-form__actions">
        <button type="submit" className="btn btn--primary">
          {isEditing ? 'Save changes' : 'Add employee'}
        </button>
        <button type="button" className="btn btn--secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
