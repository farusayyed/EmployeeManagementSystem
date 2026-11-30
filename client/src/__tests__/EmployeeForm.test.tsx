import type { FormEvent } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EmployeeForm from '../components/EmployeeForm';
import { createEmptyEmployeeForm } from '../utils/format';

describe('EmployeeForm', () => {
  it('renders required fields and submits when valid handlers are provided', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
    const onCancel = vi.fn();

    render(
      <EmployeeForm
        form={createEmptyEmployeeForm()}
        errors={{ full_name: 'Full name is required' }}
        submitting={false}
        submitLabel="Create employee"
        onChange={onChange}
        onSubmit={onSubmit}
        onCancel={onCancel}
      />
    );

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByText(/full name is required/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/full name/i), 'A');
    expect(onChange).toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: /create employee/i }));
    expect(onSubmit).toHaveBeenCalled();
  });
});
