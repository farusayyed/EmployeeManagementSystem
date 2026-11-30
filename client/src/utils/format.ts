export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function createEmptyEmployeeForm() {
  return {
    full_name: '',
    email: '',
    phone_number: '',
    department: '',
    designation: '',
    salary: '',
    joining_date: '',
    status: 'Active' as const,
  };
}
