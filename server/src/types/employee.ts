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

export interface CreateEmployeeInput {
  full_name: string;
  email: string;
  phone_number: string;
  department: string;
  designation: string;
  salary: number;
  joining_date: string;
  status: EmploymentStatus;
}

export interface UpdateEmployeeInput {
  full_name?: string;
  email?: string;
  phone_number?: string;
  department?: string;
  designation?: string;
  salary?: number;
  joining_date?: string;
  status?: EmploymentStatus;
}

export interface EmployeeFilters {
  search?: string;
  department?: string;
  status?: EmploymentStatus;
  page?: number;
  limit?: number;
}

export interface PaginatedEmployees {
  data: Employee[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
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
