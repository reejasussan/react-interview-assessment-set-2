export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value) {
  return EMAIL_REGEX.test(value.trim());
}

export function validateEmployee(values, existingEmployees = [], editingId = null) {
  const errors = {};
  const fullName = values.fullName?.trim() ?? '';
  const email = values.email?.trim() ?? '';
  const department = values.department?.trim() ?? '';
  const jobTitle = values.jobTitle?.trim() ?? '';
  const status = values.status ?? '';

  if (!fullName) {
    errors.fullName = 'Full name is required.';
  }

  if (!email) {
    errors.email = 'Email is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  } else {
    const duplicate = existingEmployees.some(
      (employee) =>
        employee.id !== editingId &&
        employee.email.toLowerCase() === email.toLowerCase()
    );
    if (duplicate) {
      errors.email = 'An employee with this email already exists.';
    }
  }

  if (!department) {
    errors.department = 'Department is required.';
  }

  if (!jobTitle) {
    errors.jobTitle = 'Job title is required.';
  }

  if (status !== 'active' && status !== 'inactive') {
    errors.status = 'Select a valid status.';
  }

  return errors;
}
