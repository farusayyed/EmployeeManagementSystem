import type { ChangeEvent, FormEvent } from 'react';
import type { EmployeeFormData, EmployeeFormErrors } from '../types/employee';
import { DEPARTMENTS } from '../types/employee';

interface EmployeeFormProps {
  form: EmployeeFormData;
  errors: EmployeeFormErrors;
  submitting: boolean;
  submitLabel: string;
  onChange: (field: keyof EmployeeFormData, value: string) => void;
  onSubmit: (event: FormEvent) => void;
  onCancel: () => void;
}

export default function EmployeeForm({
  form,
  errors,
  submitting,
  submitLabel,
  onChange,
  onSubmit,
  onCancel,
}: EmployeeFormProps) {
  const handleChange =
    (field: keyof EmployeeFormData) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      onChange(field, event.target.value);
    };

  return (
    <form className="form-panel panel" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="full_name">Full name</label>
          <input
            id="full_name"
            name="full_name"
            value={form.full_name}
            onChange={handleChange('full_name')}
            className={errors.full_name ? 'input-error' : undefined}
            placeholder="Jane Doe"
          />
          {errors.full_name ? <span className="field-error">{errors.full_name}</span> : null}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            className={errors.email ? 'input-error' : undefined}
            placeholder="jane.doe@example.com"
          />
          {errors.email ? <span className="field-error">{errors.email}</span> : null}
        </div>

        <div className="form-field">
          <label htmlFor="phone_number">Phone number</label>
          <input
            id="phone_number"
            name="phone_number"
            value={form.phone_number}
            onChange={handleChange('phone_number')}
            className={errors.phone_number ? 'input-error' : undefined}
            placeholder="+1-555-0100"
          />
          {errors.phone_number ? (
            <span className="field-error">{errors.phone_number}</span>
          ) : null}
        </div>

        <div className="form-field">
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={form.department}
            onChange={handleChange('department')}
            className={errors.department ? 'input-error' : undefined}
          >
            <option value="">Select department</option>
            {DEPARTMENTS.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
          {errors.department ? <span className="field-error">{errors.department}</span> : null}
        </div>

        <div className="form-field">
          <label htmlFor="designation">Designation</label>
          <input
            id="designation"
            name="designation"
            value={form.designation}
            onChange={handleChange('designation')}
            className={errors.designation ? 'input-error' : undefined}
            placeholder="Software Engineer"
          />
          {errors.designation ? <span className="field-error">{errors.designation}</span> : null}
        </div>

        <div className="form-field">
          <label htmlFor="salary">Salary</label>
          <input
            id="salary"
            name="salary"
            type="number"
            min="0"
            step="1"
            value={form.salary}
            onChange={handleChange('salary')}
            className={errors.salary ? 'input-error' : undefined}
            placeholder="75000"
          />
          {errors.salary ? <span className="field-error">{errors.salary}</span> : null}
        </div>

        <div className="form-field">
          <label htmlFor="joining_date">Joining date</label>
          <input
            id="joining_date"
            name="joining_date"
            type="date"
            value={form.joining_date}
            onChange={handleChange('joining_date')}
            className={errors.joining_date ? 'input-error' : undefined}
          />
          {errors.joining_date ? (
            <span className="field-error">{errors.joining_date}</span>
          ) : null}
        </div>

        <div className="form-field">
          <label htmlFor="status">Employment status</label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange('status')}
            className={errors.status ? 'input-error' : undefined}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          {errors.status ? <span className="field-error">{errors.status}</span> : null}
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
