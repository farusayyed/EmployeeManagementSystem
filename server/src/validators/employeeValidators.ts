import type { CreateEmployeeInput, UpdateEmployeeInput, EmploymentStatus } from '../types/employee.js';
import { AppError } from '../middleware/errorHandler.js';

const VALID_STATUSES: EmploymentStatus[] = ['Active', 'Inactive'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;

function requireString(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new AppError(`${field} is required`, 400);
  }
  return value.trim();
}

function validateEmail(email: string): void {
  if (!EMAIL_REGEX.test(email)) {
    throw new AppError('Email must be a valid email address', 400);
  }
}

function validatePhone(phone: string): void {
  if (!PHONE_REGEX.test(phone)) {
    throw new AppError('Phone number must be a valid phone number', 400);
  }
}

function validateSalary(salary: unknown): number {
  const num = typeof salary === 'string' ? Number(salary) : salary;
  if (typeof num !== 'number' || Number.isNaN(num) || num < 0) {
    throw new AppError('Salary must be a non-negative number', 400);
  }
  return num;
}

function validateJoiningDate(date: string): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    throw new AppError('Joining date must be a valid date (YYYY-MM-DD)', 400);
  }
  return date;
}

function validateStatus(status: unknown): EmploymentStatus {
  if (typeof status !== 'string' || !VALID_STATUSES.includes(status as EmploymentStatus)) {
    throw new AppError('Status must be either Active or Inactive', 400);
  }
  return status as EmploymentStatus;
}

export function validateCreateEmployee(body: unknown): CreateEmployeeInput {
  if (typeof body !== 'object' || body === null) {
    throw new AppError('Request body is required', 400);
  }

  const data = body as Record<string, unknown>;

  const full_name = requireString(data.full_name, 'Full name');
  const email = requireString(data.email, 'Email').toLowerCase();
  validateEmail(email);

  const phone_number = requireString(data.phone_number, 'Phone number');
  validatePhone(phone_number);

  const department = requireString(data.department, 'Department');
  const designation = requireString(data.designation, 'Designation');
  const salary = validateSalary(data.salary);
  const joining_date = validateJoiningDate(requireString(data.joining_date, 'Joining date'));
  const status = validateStatus(data.status ?? 'Active');

  if (full_name.length < 2) {
    throw new AppError('Full name must be at least 2 characters', 400);
  }

  return {
    full_name,
    email,
    phone_number,
    department,
    designation,
    salary,
    joining_date,
    status,
  };
}

export function validateUpdateEmployee(body: unknown): UpdateEmployeeInput {
  if (typeof body !== 'object' || body === null) {
    throw new AppError('Request body is required', 400);
  }

  const data = body as Record<string, unknown>;
  const result: UpdateEmployeeInput = {};

  if (data.full_name !== undefined) {
    result.full_name = requireString(data.full_name, 'Full name');
    if (result.full_name.length < 2) {
      throw new AppError('Full name must be at least 2 characters', 400);
    }
  }

  if (data.email !== undefined) {
    result.email = requireString(data.email, 'Email').toLowerCase();
    validateEmail(result.email);
  }

  if (data.phone_number !== undefined) {
    result.phone_number = requireString(data.phone_number, 'Phone number');
    validatePhone(result.phone_number);
  }

  if (data.department !== undefined) {
    result.department = requireString(data.department, 'Department');
  }

  if (data.designation !== undefined) {
    result.designation = requireString(data.designation, 'Designation');
  }

  if (data.salary !== undefined) {
    result.salary = validateSalary(data.salary);
  }

  if (data.joining_date !== undefined) {
    result.joining_date = validateJoiningDate(requireString(data.joining_date, 'Joining date'));
  }

  if (data.status !== undefined) {
    result.status = validateStatus(data.status);
  }

  if (Object.keys(result).length === 0) {
    throw new AppError('At least one field must be provided for update', 400);
  }

  return result;
}

export function parseId(idParam: string | string[]): number {
  const raw = Array.isArray(idParam) ? idParam[0] : idParam;
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('Invalid employee ID', 400);
  }
  return id;
}
