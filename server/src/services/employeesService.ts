import { query } from '../config/database.js';
import { AppError } from '../middleware/errorHandler.js';
import type {
  CreateEmployeeInput,
  UpdateEmployeeInput,
  Employee,
  EmployeeFilters,
  PaginatedEmployees,
} from '../types/employee.js';

function mapRow(row: Employee): Employee {
  return {
    ...row,
    salary: Number(row.salary),
    joining_date:
      typeof row.joining_date === 'string'
        ? row.joining_date.slice(0, 10)
        : new Date(row.joining_date).toISOString().slice(0, 10),
    created_at:
      typeof row.created_at === 'string' ? row.created_at : new Date(row.created_at).toISOString(),
    updated_at:
      typeof row.updated_at === 'string' ? row.updated_at : new Date(row.updated_at).toISOString(),
  };
}

export async function getEmployees(filters: EmployeeFilters): Promise<PaginatedEmployees> {
  const page = filters.page && filters.page > 0 ? filters.page : 1;
  const limit = filters.limit && filters.limit > 0 ? Math.min(filters.limit, 100) : 10;
  const offset = (page - 1) * limit;

  const conditions: string[] = [];
  const values: unknown[] = [];
  let paramIndex = 1;

  if (filters.search) {
    conditions.push(
      `(full_name ILIKE $${paramIndex} OR email ILIKE $${paramIndex})`
    );
    values.push(`%${filters.search}%`);
    paramIndex += 1;
  }

  if (filters.department) {
    conditions.push(`department = $${paramIndex}`);
    values.push(filters.department);
    paramIndex += 1;
  }

  if (filters.status) {
    conditions.push(`status = $${paramIndex}`);
    values.push(filters.status);
    paramIndex += 1;
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  const countResult = await query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM employees ${whereClause}`,
    values
  );
  const total = Number(countResult.rows[0]?.count ?? 0);

  const dataResult = await query<Employee>(
    `SELECT id, full_name, email, phone_number, department, designation,
            salary, joining_date, status, created_at, updated_at
     FROM employees
     ${whereClause}
     ORDER BY created_at DESC
     LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
    [...values, limit, offset]
  );

  return {
    data: dataResult.rows.map(mapRow),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 0,
    },
  };
}

export async function getEmployeeById(id: number): Promise<Employee> {
  const result = await query<Employee>(
    `SELECT id, full_name, email, phone_number, department, designation,
            salary, joining_date, status, created_at, updated_at
     FROM employees
     WHERE id = $1`,
    [id]
  );

  if (result.rows.length === 0) {
    throw new AppError('Employee not found', 404);
  }

  return mapRow(result.rows[0]);
}

export async function createEmployee(input: CreateEmployeeInput): Promise<Employee> {
  const result = await query<Employee>(
    `INSERT INTO employees
      (full_name, email, phone_number, department, designation, salary, joining_date, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING id, full_name, email, phone_number, department, designation,
               salary, joining_date, status, created_at, updated_at`,
    [
      input.full_name,
      input.email,
      input.phone_number,
      input.department,
      input.designation,
      input.salary,
      input.joining_date,
      input.status,
    ]
  );

  return mapRow(result.rows[0]);
}

export async function updateEmployee(id: number, input: UpdateEmployeeInput): Promise<Employee> {
  await getEmployeeById(id);

  const fields: string[] = [];
  const values: unknown[] = [];
  let paramIndex = 1;

  const entries: [keyof UpdateEmployeeInput, unknown][] = Object.entries(input) as [
    keyof UpdateEmployeeInput,
    unknown,
  ][];

  for (const [key, value] of entries) {
    if (value !== undefined) {
      fields.push(`${key} = $${paramIndex}`);
      values.push(value);
      paramIndex += 1;
    }
  }

  fields.push(`updated_at = CURRENT_TIMESTAMP`);

  const result = await query<Employee>(
    `UPDATE employees
     SET ${fields.join(', ')}
     WHERE id = $${paramIndex}
     RETURNING id, full_name, email, phone_number, department, designation,
               salary, joining_date, status, created_at, updated_at`,
    [...values, id]
  );

  return mapRow(result.rows[0]);
}

export async function deleteEmployee(id: number): Promise<void> {
  const result = await query('DELETE FROM employees WHERE id = $1 RETURNING id', [id]);

  if (result.rowCount === 0) {
    throw new AppError('Employee not found', 404);
  }
}
