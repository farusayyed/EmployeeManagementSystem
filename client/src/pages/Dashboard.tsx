import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchDashboardStats } from '../api/dashboard';
import { getErrorMessage } from '../api/client';
import type { DashboardStats } from '../types/employee';
import StatCard from '../components/StatCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import StatusBadge from '../components/StatusBadge';
import { formatDate } from '../utils/format';

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchDashboardStats();
        if (active) {
          setStats(data);
        }
      } catch (err) {
        if (active) {
          setError(getErrorMessage(err, 'Failed to load dashboard stats'));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  return (
    <div className="fade-up">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of workforce distribution and recent hires.</p>
        </div>
        <Link to="/employees/new" className="btn btn-primary">
          Add employee
        </Link>
      </div>

      <ErrorMessage message={error} />

      {stats ? (
        <>
          <div className="stats-grid">
            <StatCard label="Total employees" value={stats.totalEmployees} />
            <StatCard label="Active employees" value={stats.activeEmployees} variant="active" />
            <StatCard
              label="Inactive employees"
              value={stats.inactiveEmployees}
              variant="inactive"
            />
          </div>

          <div className="dashboard-grid">
            <section className="section-card panel">
              <h2>Department overview</h2>
              {stats.departmentOverview.length === 0 ? (
                <EmptyState title="No department data yet" />
              ) : (
                <div className="dept-list">
                  {stats.departmentOverview.map((item) => {
                    const max = Math.max(...stats.departmentOverview.map((d) => d.count), 1);
                    const width = `${Math.round((item.count / max) * 100)}%`;
                    return (
                      <div key={item.department} className="dept-row">
                        <div>
                          <div className="dept-meta">
                            <span>{item.department}</span>
                            <span>{item.count}</span>
                          </div>
                          <div className="dept-bar">
                            <span style={{ width }} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="section-card panel">
              <h2>Recent employees</h2>
              {stats.recentEmployees.length === 0 ? (
                <EmptyState title="No recent employees" />
              ) : (
                <div className="recent-list">
                  {stats.recentEmployees.map((employee) => (
                    <div key={employee.id} className="recent-item">
                      <div>
                        <strong>{employee.full_name}</strong>
                        <span>
                          {employee.department} · Joined {formatDate(employee.joining_date)}
                        </span>
                      </div>
                      <StatusBadge status={employee.status} />
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </>
      ) : null}
    </div>
  );
}
