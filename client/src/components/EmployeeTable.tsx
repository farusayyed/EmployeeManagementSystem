import { Link } from 'react-router-dom';
import type { Employee } from '../types/employee';
import { formatCurrency, formatDate } from '../utils/format';
import StatusBadge from './StatusBadge';
import EmptyState from './EmptyState';

interface EmployeeTableProps {
  employees: Employee[];
  onDelete: (employee: Employee) => void;
}

export default function EmployeeTable({ employees, onDelete }: EmployeeTableProps) {
  if (employees.length === 0) {
    return (
      <EmptyState
        title="No employees found"
        description="Try adjusting your search or filters, or add a new employee."
      />
    );
  }

  return (
    <div className="table-wrap">
      <table className="employee-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Salary</th>
            <th>Joined</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>
                <strong>{employee.full_name}</strong>
              </td>
              <td>{employee.email}</td>
              <td>{employee.department}</td>
              <td>{employee.designation}</td>
              <td>{formatCurrency(Number(employee.salary))}</td>
              <td>{formatDate(employee.joining_date)}</td>
              <td>
                <StatusBadge status={employee.status} />
              </td>
              <td>
                <div className="actions">
                  <Link className="btn btn-secondary" to={`/employees/${employee.id}/edit`}>
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => onDelete(employee)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
