import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">EMS</div>
          <h2>Employee Management</h2>
          <p>Admin dashboard for people operations</p>
        </div>

        <button
          type="button"
          className="btn btn-secondary mobile-nav-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
        >
          {menuOpen ? 'Hide menu' : 'Show menu'}
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            <span className="icon">▣</span>
            Dashboard
          </NavLink>
          <NavLink
            to="/employees"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            <span className="icon">☰</span>
            Employees
          </NavLink>
          <NavLink
            to="/employees/new"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            <span className="icon">＋</span>
            Add Employee
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          Connected to Express API and PostgreSQL. Use this dashboard to manage employee records.
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
