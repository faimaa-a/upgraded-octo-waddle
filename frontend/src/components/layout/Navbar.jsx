import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function navButtonStyle(active) {
  return {
    background: active ? 'rgba(47, 107, 79, 0.1)' : 'rgba(255,255,255,0.52)',
    color: active ? 'var(--pine-900)' : 'var(--text)',
    border: `1px solid ${active ? 'rgba(23, 51, 40, 0.18)' : 'rgba(23, 51, 40, 0.1)'}`,
  };
}

function Brand() {
  return (
    <span className="brand-lockup">
      <span className="brand-mark" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </svg>
      </span>
      <span className="brand-wordmark">Swing<span>Master</span></span>
    </span>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const charitiesActive = location.pathname.startsWith('/charities');
  const dashboardHref = user?.role === 'admin' ? '/admin' : '/dashboard';
  const dashboardActive = user && location.pathname.startsWith(user.role === 'admin' ? '/admin' : '/dashboard');

  return (
    <nav className="public-nav">
      <div className="public-nav-bar">
        <Link to="/">
          <Brand />
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="hide-mobile">
          <Link to="/charities" className="btn btn-sm" style={navButtonStyle(charitiesActive)}>Charities</Link>
          {user ? (
            <>
              <Link to={dashboardHref} className="btn btn-sm" style={navButtonStyle(dashboardActive)}>My Area</Link>
              <button onClick={logout} className="btn btn-outline btn-sm">Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Sign In</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Become a Member</Link>
            </>
          )}
        </div>

        <button onClick={() => setMenuOpen((open) => !open)} style={{ padding: 8, color: 'var(--text)' }} className="show-mobile">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={menuOpen ? 'M18 6L6 18M6 6l12 12' : 'M3 12h18M3 6h18M3 18h18'} />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="container show-mobile" style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 10 }}>
          <div className="card card-soft" style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link to="/charities" className="btn btn-ghost" style={navButtonStyle(charitiesActive)} onClick={() => setMenuOpen(false)}>Charities</Link>
            {user ? (
              <>
                <Link to={dashboardHref} className="btn btn-ghost" style={navButtonStyle(dashboardActive)} onClick={() => setMenuOpen(false)}>My Area</Link>
                <button onClick={() => { logout(); setMenuOpen(false); }} className="btn btn-outline">Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost" onClick={() => setMenuOpen(false)}>Sign In</Link>
                <Link to="/register" className="btn btn-primary" onClick={() => setMenuOpen(false)}>Become a Member</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
