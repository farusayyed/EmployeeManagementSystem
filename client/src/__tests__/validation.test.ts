import { describe, expect, it } from 'vitest';
import { hasFormErrors, validateEmployeeForm } from '../utils/validation';
import { createEmptyEmployeeForm } from '../utils/format';

describe('validateEmployeeForm', () => {
  it('returns errors for an empty form', () => {
    const errors = validateEmployeeForm(createEmptyEmployeeForm());

    expect(errors.full_name).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.phone_number).toBeTruthy();
    expect(errors.department).toBeTruthy();
    expect(errors.designation).toBeTruthy();
    expect(errors.salary).toBeTruthy();
    expect(errors.joining_date).toBeTruthy();
    expect(hasFormErrors(errors)).toBe(true);
  });

  it('accepts a valid form', () => {
    const errors = validateEmployeeForm({
      full_name: 'Jane Doe',
      email: 'jane.doe@example.com',
      phone_number: '+1-555-0100',
      department: 'Engineering',
      designation: 'Engineer',
      salary: '85000',
      joining_date: '2024-01-15',
      status: 'Active',
    });

    expect(errors).toEqual({});
    expect(hasFormErrors(errors)).toBe(false);
  });

  it('rejects invalid email and negative salary', () => {
    const errors = validateEmployeeForm({
      full_name: 'Jane Doe',
      email: 'invalid-email',
      phone_number: '+1-555-0100',
      department: 'Engineering',
      designation: 'Engineer',
      salary: '-10',
      joining_date: '2024-01-15',
      status: 'Active',
    });

    expect(errors.email).toMatch(/valid email/i);
    expect(errors.salary).toMatch(/non-negative/i);
  });
});
