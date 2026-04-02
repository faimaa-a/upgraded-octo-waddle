import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ADMIN_NAV = [
  { to: '/admin', label: 'Overview', icon: 'OV' },
  { to: '/admin/users', label: 'Users', icon: 'US' },
  { to: '/admin/draws', label: 'Draws', icon: 'DR' },
  { to: '/admin/charities', label: 'Charities', icon: 'CH' },
  { to: '/admin/winners', label: 'Winners', icon: 'WI' },
];

function Brand() {
  return (
    <div className="brand-lockup">
      <span className="brand-mark" aria-hidden="true" style={{ background: 'linear-gradient(145deg, var(--terracotta), #8b4a33)' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M3 7h18M6 12h12M10 17h4" />
        </svg>
      </span>
      <span className="brand-wordmark">Swing<span>Master</span></span>
    </div>
  );
}

export default function AdminShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const RailContent = ({ mobile = false }) => (
    <>
      <div>
        <Brand />
        <div style={{ marginTop: 18 }} className="shell-status">
          <div className="section-kicker section-kicker-amber" style={{ marginBottom: 12 }}>Operations</div>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>Monitor members, draws, and payouts.</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-2)' }}>
            This admin area keeps the same behavior, but now sits inside the new editorial control-room shell.
          </div>
        </div>
      </div>

      <nav className="nav-stack">
        {ADMIN_NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/admin'}
            onClick={() => mobile && setMobileOpen(false)}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <span className="nav-icon" style={{ fontSize: '0.7rem', fontWeight: 700 }}>{item.icon}</span>
            <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="shell-user">
        <div style={{ fontWeight: 700 }}>{user?.name}</div>
        <button onClick={() => navigate('/dashboard')} className="btn btn-ghost btn-sm">User View</button>
        <button onClick={handleLogout} className="btn btn-outline btn-sm">Sign Out</button>
      </div>
    </>
  );

  return (
    <div className="site-shell">
      <div className="site-frame">
        <div className="hide-mobile shell-layout">
          <aside className="shell-rail">
            <RailContent />
          </aside>
          <div className="shell-main">
            <div className="shell-topbar">
              <div className="shell-heading">
                <strong>Operations Panel</strong>
                <span>Users, draws, charities, winners</span>
              </div>
              <span className="badge badge-amber">Admin access</span>
            </div>
            <main className="shell-content">
              <Outlet />
            </main>
          </div>
        </div>

        <div className="show-mobile" style={{ flexDirection: 'column', minHeight: '100%' }}>
          <div className="shell-topbar">
            <Brand />
            <button onClick={() => setMobileOpen((open) => !open)} className="btn btn-ghost btn-sm">
              {mobileOpen ? 'Close' : 'Menu'}
            </button>
          </div>
          {mobileOpen && (
            <div style={{ padding: '12px' }}>
              <div className="shell-rail" style={{ minHeight: 'auto', position: 'static' }}>
                <RailContent mobile />
              </div>
            </div>
          )}
          <main className="shell-content">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
