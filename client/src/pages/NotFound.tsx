import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="fade-up" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1>Page not found</h1>
      <p style={{ color: 'var(--text-muted)', margin: '1rem 0 1.5rem' }}>
        The page you requested does not exist.
      </p>
      <Link to="/" className="btn btn-primary">
        Back to dashboard
      </Link>
    </div>
  );
}
