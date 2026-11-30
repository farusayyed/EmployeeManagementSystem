import apiClient from './client';
import type { DashboardStats } from '../types/employee';

export async function fetchDashboardStats(): Promise<DashboardStats> {
  const response = await apiClient.get<{ success: boolean; data: DashboardStats }>(
    '/dashboard/stats'
  );
  return response.data.data;
}
