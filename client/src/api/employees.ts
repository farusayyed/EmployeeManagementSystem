import apiClient from './client';
import type {
  Employee,
  EmployeeFormData,
  EmployeesResponse,
  EmploymentStatus,
} from '../types/employee';

export interface EmployeeListParams {
  search?: string;
  department?: string;
  status?: EmploymentStatus | '';
  page?: number;
  limit?: number;
}

function toPayload(form: EmployeeFormData) {
  return {
    full_name: form.full_name.trim(),
    email: form.email.trim().toLowerCase(),
    phone_number: form.phone_number.trim(),
    department: form.department,
    designation: form.designation.trim(),
    salary: Number(form.salary),
    joining_date: form.joining_date,
    status: form.status,
  };
}

export async function fetchEmployees(params: EmployeeListParams): Promise<EmployeesResponse> {
  const response = await apiClient.get<EmployeesResponse>('/employees', { params });
  return response.data;
}

export async function fetchEmployee(id: number): Promise<Employee> {
  const response = await apiClient.get<{ success: boolean; data: Employee }>(`/employees/${id}`);
  return response.data.data;
}

export async function createEmployee(form: EmployeeFormData): Promise<Employee> {
  const response = await apiClient.post<{ success: boolean; data: Employee }>(
    '/employees',
    toPayload(form)
  );
  return response.data.data;
}

export async function updateEmployee(id: number, form: EmployeeFormData): Promise<Employee> {
  const response = await apiClient.put<{ success: boolean; data: Employee }>(
    `/employees/${id}`,
    toPayload(form)
  );
  return response.data.data;
}

export async function deleteEmployee(id: number): Promise<void> {
  await apiClient.delete(`/employees/${id}`);
}
