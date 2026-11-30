import { query } from '../config/database.js';
import type { DashboardStats, DepartmentStat, Employee } from '../types/employee.js';

export async function getDashboardStats(): Promise<DashboardStats> {
  const totals = await query<{ total: string; active: string; inactive: string }>(
    `SELECT
       COUNT(*)::text AS total,
       COUNT(*) FILTER (WHERE status = 'Active')::text AS active,
       COUNT(*) FILTER (WHERE status = 'Inactive')::text AS inactive
     FROM employees`
  );

  const departments = await query<DepartmentStat>(
    `SELECT department, COUNT(*)::int AS count
     FROM employees
     GROUP BY department
     ORDER BY count DESC, department ASC`
  );

  const recent = await query<Employee>(
    `SELECT id, full_name, email, phone_number, department, designation,
            salary, joining_date, status, created_at, updated_at
     FROM employees
     ORDER BY created_at DESC
     LIMIT 5`
  );

  const row = totals.rows[0];

  return {
    totalEmployees: Number(row?.total ?? 0),
    activeEmployees: Number(row?.active ?? 0),
    inactiveEmployees: Number(row?.inactive ?? 0),
    departmentOverview: departments.rows.map((d) => ({
      department: d.department,
      count: Number(d.count),
    })),
    recentEmployees: recent.rows.map((emp) => ({
      ...emp,
      salary: Number(emp.salary),
      joining_date:
        typeof emp.joining_date === 'string'
          ? emp.joining_date.slice(0, 10)
          : new Date(emp.joining_date).toISOString().slice(0, 10),
      created_at:
        typeof emp.created_at === 'string'
          ? emp.created_at
          : new Date(emp.created_at).toISOString(),
      updated_at:
        typeof emp.updated_at === 'string'
          ? emp.updated_at
          : new Date(emp.updated_at).toISOString(),
    })),
  };
}
