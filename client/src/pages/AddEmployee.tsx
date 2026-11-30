import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import ErrorMessage from '../components/ErrorMessage';
import SuccessMessage from '../components/SuccessMessage';
import { createEmployee } from '../api/employees';
import { getErrorMessage } from '../api/client';
import type { EmployeeFormData, EmployeeFormErrors } from '../types/employee';
import { createEmptyEmployeeForm } from '../utils/format';
import { hasFormErrors, validateEmployeeForm } from '../utils/validation';

export default function AddEmployee() {
  const navigate = useNavigate();
  const [form, setForm] = useState<EmployeeFormData>(createEmptyEmployeeForm());
  const [errors, setErrors] = useState<EmployeeFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
      const employee = await createEmployee(form);
      setSuccess(`Employee ${employee.full_name} created successfully`);
      window.setTimeout(() => {
        navigate('/employees');
      }, 700);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to create employee'));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fade-up">
      <div className="page-header">
        <div>
          <h1>Add employee</h1>
          <p>Create a new employee record in PostgreSQL through the API.</p>
        </div>
      </div>

      <ErrorMessage message={error} />
      <SuccessMessage message={success} />

      <EmployeeForm
        form={form}
        errors={errors}
        submitting={submitting}
        submitLabel="Create employee"
        onChange={handleChange}
        onSubmit={(event) => {
          void handleSubmit(event);
        }}
        onCancel={() => navigate('/employees')}
      />
    </div>
  );
}
