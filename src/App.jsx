import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import NavMenu from './components/NavMenu.jsx';

/**
 * App shell:
 * - Header with brand + Admin link
 * - Left nav menu (models) on large screens; collapses on mobile
 * - Right content area where nested routes render
 */
export default function App() {
  return (
    <div className="container">
      <header className="header">
        <div className="brand">🚛 Kenworth Trucks</div>
        <nav className="nav">
          <Link className="link" to="/">Public</Link>
          <Link className="link" to="/admin">Admin</Link>
        </nav>
      </header>

      <div className="grid grid-cols-2">
        {/* Menu is always visible (stacks on mobile) */}
        <div className="card"><NavMenu /></div>
        {/* Page content (list/detail/admin) */}
        <div className="card"><Outlet /></div>
      </div>
    </div>
  );
}