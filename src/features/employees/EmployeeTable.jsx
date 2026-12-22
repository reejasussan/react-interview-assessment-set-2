export default function EmployeeTable({
  employees,
  pendingDeleteId,
  onEdit,
  onRequestDelete,
  onConfirmDelete,
  onCancelDelete,
}) {
  return (
    <div className="emp-table-wrap">
      <table className="emp-table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Department</th>
            <th scope="col">Job title</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => {
            const isConfirming = pendingDeleteId === employee.id;
            return (
              <tr key={employee.id}>
                <td data-label="Name" className="emp-name">
                  {employee.fullName}
                </td>
                <td data-label="Email">{employee.email}</td>
                <td data-label="Department">{employee.department}</td>
                <td data-label="Job title">{employee.jobTitle}</td>
                <td data-label="Status">
                  <span
                    className={`emp-badge emp-badge--${employee.status}`}
                  >
                    {employee.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td data-label="Actions" className="emp-actions-cell">
                  {isConfirming ? (
                    <div className="emp-confirm" role="group" aria-label={`Confirm delete ${employee.fullName}`}>
                      <span className="emp-confirm__text">Delete?</span>
                      <button
                        type="button"
                        className="btn btn--danger btn--sm"
                        onClick={() => onConfirmDelete(employee.id)}
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={onCancelDelete}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="emp-row-actions">
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={() => onEdit(employee)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn--danger-outline btn--sm"
                        onClick={() => onRequestDelete(employee.id)}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
