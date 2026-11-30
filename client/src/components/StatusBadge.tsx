import type { EmploymentStatus } from '../types/employee';

interface StatusBadgeProps {
  status: EmploymentStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const className = status === 'Active' ? 'badge badge-active' : 'badge badge-inactive';
  return <span className={className}>{status}</span>;
}
