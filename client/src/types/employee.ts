export type EmploymentStatus = 'Active' | 'Inactive';

export interface Employee {
  id: number;
  full_name: string;
  email: string;
  phone_number: string;
  department: string;
  designation: string;
  salary: number;
  joining_date: string;
  status: EmploymentStatus;
  created_at: string;
  updated_at: string;
}

export interface EmployeeFormData {
  full_name: string;
  email: string;
  phone_number: string;
  department: string;
  designation: string;
  salary: string;
  joining_date: string;
  status: EmploymentStatus;
}

export interface EmployeeFormErrors {
  full_name?: string;
  email?: string;
  phone_number?: string;
  department?: string;
  designation?: string;
  salary?: string;
  joining_date?: string;
  status?: string;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface EmployeesResponse {
  success: boolean;
  message: string;
  data: Employee[];
  pagination: PaginationInfo;
}

export interface DepartmentStat {
  department: string;
  count: number;
}

export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
  departmentOverview: DepartmentStat[];
  recentEmployees: Employee[];
}

export const DEPARTMENTS = [
  'Engineering',
  'Human Resources',
  'Finance',
  'Marketing',
  'Sales',
  'Customer Support',
  'Operations',
  'Product',
] as const;
