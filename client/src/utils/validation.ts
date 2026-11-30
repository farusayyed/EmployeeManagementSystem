import type { EmployeeFormData, EmployeeFormErrors } from '../types/employee';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;

export function validateEmployeeForm(form: EmployeeFormData): EmployeeFormErrors {
  const errors: EmployeeFormErrors = {};

  if (!form.full_name.trim()) {
    errors.full_name = 'Full name is required';
  } else if (form.full_name.trim().length < 2) {
    errors.full_name = 'Full name must be at least 2 characters';
  }

  if (!form.email.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Enter a valid email address';
  }

  if (!form.phone_number.trim()) {
    errors.phone_number = 'Phone number is required';
  } else if (!PHONE_REGEX.test(form.phone_number.trim())) {
    errors.phone_number = 'Enter a valid phone number';
  }

  if (!form.department) {
    errors.department = 'Department is required';
  }

  if (!form.designation.trim()) {
    errors.designation = 'Designation is required';
  }

  if (!form.salary.trim()) {
    errors.salary = 'Salary is required';
  } else if (Number.isNaN(Number(form.salary)) || Number(form.salary) < 0) {
    errors.salary = 'Salary must be a non-negative number';
  }

  if (!form.joining_date) {
    errors.joining_date = 'Joining date is required';
  }

  if (form.status !== 'Active' && form.status !== 'Inactive') {
    errors.status = 'Status must be Active or Inactive';
  }

  return errors;
}

export function hasFormErrors(errors: EmployeeFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
