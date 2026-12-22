import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import EmployeeDirectory from './EmployeeDirectory.jsx';

describe('EmployeeDirectory', () => {
  it('filters by combined search, department, and status, shows empty state, and resets', async () => {
    const user = userEvent.setup();
    render(<EmployeeDirectory />);

    expect(screen.getByText('Aarav Nair')).toBeInTheDocument();
    expect(screen.getByText('Maya Patel')).toBeInTheDocument();

    await user.type(screen.getByLabelText(/search/i), 'aarav');
    await user.selectOptions(screen.getByLabelText(/^department$/i), 'Engineering');
    await user.selectOptions(screen.getByLabelText(/^status$/i), 'active');

    expect(screen.getByText('Aarav Nair')).toBeInTheDocument();
    expect(screen.queryByText('Maya Patel')).not.toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/^status$/i), 'inactive');
    expect(
      screen.getByText(/no employees match the current search and filter criteria/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear filters/i }));
    expect(screen.getByText('Aarav Nair')).toBeInTheDocument();
    expect(screen.getByText('Maya Patel')).toBeInTheDocument();
    expect(screen.getByText('Noah Kim')).toBeInTheDocument();
  });

  it('validates required fields and email format before creating an employee', async () => {
    const user = userEvent.setup();
    render(<EmployeeDirectory />);

    await user.click(screen.getByRole('button', { name: /\+ add employee/i }));
    await user.click(screen.getByRole('button', { name: /^add employee$/i }));

    expect(screen.getByText('Full name is required.')).toBeInTheDocument();
    expect(screen.getByText('Email is required.')).toBeInTheDocument();
    expect(screen.getByText('Department is required.')).toBeInTheDocument();
    expect(screen.getByText('Job title is required.')).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('aria-invalid', 'true');

    await user.type(screen.getByLabelText(/full name/i), 'Priya Verma');
    await user.type(screen.getByLabelText(/email/i), 'not-an-email');
    await user.selectOptions(screen.getByLabelText(/^department$/i, { selector: '#emp-department' }), 'Engineering');
    await user.type(screen.getByLabelText(/job title/i), 'QA Engineer');
    await user.click(screen.getByRole('button', { name: /^add employee$/i }));

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();

    await user.clear(screen.getByLabelText(/email/i));
    await user.type(screen.getByLabelText(/email/i), 'priya.verma@company.com');
    await user.click(screen.getByRole('button', { name: /^add employee$/i }));

    expect(screen.getByText('Priya Verma')).toBeInTheDocument();
    expect(screen.getByText('priya.verma@company.com')).toBeInTheDocument();
  });

  it('edits an existing employee and updates the displayed row', async () => {
    const user = userEvent.setup();
    render(<EmployeeDirectory />);

    const aaravRow = screen.getByText('Aarav Nair').closest('tr');
    await user.click(within(aaravRow).getByRole('button', { name: /edit/i }));

    const titleInput = screen.getByLabelText(/job title/i);
    await user.clear(titleInput);
    await user.type(titleInput, 'Staff Frontend Engineer');
    await user.selectOptions(
      screen.getByLabelText(/^status$/i, { selector: '#emp-status' }),
      'inactive'
    );
    await user.click(screen.getByRole('button', { name: /save changes/i }));

    const updatedRow = screen.getByText('Aarav Nair').closest('tr');
    expect(within(updatedRow).getByText('Staff Frontend Engineer')).toBeInTheDocument();
    expect(within(updatedRow).getByText('Inactive')).toBeInTheDocument();
  });

  it('requires confirmation before deleting an employee', async () => {
    const user = userEvent.setup();
    render(<EmployeeDirectory />);

    const mayaRow = screen.getByText('Maya Patel').closest('tr');
    await user.click(within(mayaRow).getByRole('button', { name: /delete/i }));
    await user.click(within(mayaRow).getByRole('button', { name: /cancel/i }));
    expect(screen.getByText('Maya Patel')).toBeInTheDocument();

    await user.click(within(mayaRow).getByRole('button', { name: /delete/i }));
    await user.click(within(mayaRow).getByRole('button', { name: /confirm/i }));
    expect(screen.queryByText('Maya Patel')).not.toBeInTheDocument();
  });
});
