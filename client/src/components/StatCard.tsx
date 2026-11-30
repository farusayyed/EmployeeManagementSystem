interface StatCardProps {
  label: string;
  value: number;
  variant?: 'default' | 'active' | 'inactive';
}

export default function StatCard({ label, value, variant = 'default' }: StatCardProps) {
  return (
    <div className={`stat-card fade-up ${variant}`}>
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </div>
  );
}
