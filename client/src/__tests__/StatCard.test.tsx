import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatCard from '../components/StatCard';

describe('StatCard', () => {
  it('renders label and value', () => {
    render(<StatCard label="Total employees" value={42} />);

    expect(screen.getByText('Total employees')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
  });
});
