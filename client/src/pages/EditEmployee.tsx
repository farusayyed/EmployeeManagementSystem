import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import ErrorMessage from '../components/ErrorMessage';
import SuccessMessage from '../components/SuccessMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { fetchEmployee, updateEmployee } from '../api/employees';
import { getErrorMessage } from '../api/client';
import type { EmployeeFormData, EmployeeFormErrors } from '../types/employee';
import { createEmptyEmployeeForm } from '../utils/format';
import { hasFormErrors, validateEmployeeForm } from '../utils/validation';

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const employeeId = Number(id);

  const [form, setForm] = useState<EmployeeFormData>(createEmptyEmployeeForm());
  const [errors, setErrors] = useState<EmployeeFormErrors>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let active = true;

    async function load() {
      if (!Number.isInteger(employeeId) || employeeId <= 0) {
        setError('Invalid employee ID');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const employee = await fetchEmployee(employeeId);
        if (!active) {
          return;
        }

        setForm({
          full_name: employee.full_name,
          email: employee.email,
          phone_number: employee.phone_number,
          department: employee.department,
          designation: employee.designation,
          salary: String(employee.salary),
          joining_date: employee.joining_date.slice(0, 10),
          status: employee.status,
        });
      } catch (err) {
        if (active) {
          setError(getErrorMessage(err, 'Failed to load employee'));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [employeeId]);

  function handleChange(field: keyof EmployeeFormData, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const validationErrors = validateEmployeeForm(form);
    setErrors(validationErrors);

    if (hasFormErrors(validationErrors)) {
      return;
    }

    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const employee = await updateEmployee(employeeId, form);
      setSuccess(`Employee ${employee.full_name} updated successfully`);
      window.setTimeout(() => {
        navigate('/employees');
      }, 700);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update employee'));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <LoadingSpinner message="Loading employee..." />;
  }

  return (
    <div className="fade-up">
      <div className="page-header">
        <div>
          <h1>Edit employee</h1>
          <p>Update employee details and save changes to the database.</p>
        </div>
      </div>

      <ErrorMessage message={error} />
      <SuccessMessage message={success} />

      {!error || form.full_name ? (
        <EmployeeForm
          form={form}
          errors={errors}
          submitting={submitting}
          submitLabel="Save changes"
          onChange={handleChange}
          onSubmit={(event) => {
            void handleSubmit(event);
          }}
          onCancel={() => navigate('/employees')}
        />
      ) : null}
    </div>
  );
}
