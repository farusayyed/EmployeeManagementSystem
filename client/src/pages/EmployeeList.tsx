import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteEmployee, fetchEmployees } from '../api/employees';
import { getErrorMessage } from '../api/client';
import type { Employee, EmploymentStatus, PaginationInfo } from '../types/employee';
import { DEPARTMENTS } from '../types/employee';
import EmployeeTable from '../components/EmployeeTable';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import SuccessMessage from '../components/SuccessMessage';
import ConfirmDialog from '../components/ConfirmDialog';

export default function EmployeeList() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState<EmploymentStatus | ''>('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [pendingDelete, setPendingDelete] = useState<Employee | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [search]);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetchEmployees({
        search: debouncedSearch || undefined,
        department: department || undefined,
        status,
        page,
        limit: 10,
      });
      setEmployees(response.data);
      setPagination(response.pagination);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load employees'));
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, department, status, page]);

  useEffect(() => {
    void loadEmployees();
  }, [loadEmployees]);

  async function handleConfirmDelete() {
    if (!pendingDelete) {
      return;
    }

    setDeleting(true);
    setError('');
    setSuccess('');

    try {
      await deleteEmployee(pendingDelete.id);
      setSuccess(`Deleted ${pendingDelete.full_name}`);
      setPendingDelete(null);

      if (employees.length === 1 && page > 1) {
        setPage((current) => current - 1);
      } else {
        await loadEmployees();
      }
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete employee'));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="fade-up">
      <div className="page-header">
        <div>
          <h1>Employees</h1>
          <p>Search, filter, and manage employee records.</p>
        </div>
        <Link to="/employees/new" className="btn btn-primary">
          Add employee
        </Link>
      </div>

      <ErrorMessage message={error} />
      <SuccessMessage message={success} />

      <div className="toolbar">
        <input
          type="search"
          placeholder="Search by name or email"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search employees"
        />
        <select
          value={department}
          onChange={(event) => {
            setDepartment(event.target.value);
            setPage(1);
          }}
          aria-label="Filter by department"
        >
          <option value="">All departments</option>
          {DEPARTMENTS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value as EmploymentStatus | '');
            setPage(1);
          }}
          aria-label="Filter by status"
        >
          <option value="">All statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setSearch('');
            setDepartment('');
            setStatus('');
            setPage(1);
          }}
        >
          Reset
        </button>
      </div>

      <div className="panel" style={{ padding: '1rem' }}>
        {loading ? (
          <LoadingSpinner message="Loading employees..." />
        ) : (
          <>
            <EmployeeTable employees={employees} onDelete={setPendingDelete} />
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              total={pagination.total}
              onPageChange={setPage}
            />
          </>
        )}
      </div>

      {pendingDelete ? (
        <ConfirmDialog
          title="Delete employee"
          message={`Are you sure you want to delete ${pendingDelete.full_name}? This action cannot be undone.`}
          onCancel={() => setPendingDelete(null)}
          onConfirm={() => {
            void handleConfirmDelete();
          }}
          loading={deleting}
        />
      ) : null}
    </div>
  );
}
