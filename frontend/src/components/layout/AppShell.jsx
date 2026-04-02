import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg> },
  { to: '/scores', label: 'My Scores', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 19V6l12-3v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="15" r="3"/></svg> },
  { to: '/draws', label: 'Prize Draws', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg> },
  { to: '/winnings', label: 'Winnings', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> },
  { to: '/settings', label: 'Settings', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg> },
];

function Brand() {
  return (
    <div className="brand-lockup">
      <span className="brand-mark" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </svg>
      </span>
      <span className="brand-wordmark">Swing<span>Master</span></span>
    </div>
  );
}

export default function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isActive = user?.subscriptionStatus === 'active';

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
          <div className="section-kicker section-kicker-lime" style={{ marginBottom: 12 }}>
            {isActive ? 'Member active' : 'Setup in progress'}
          </div>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>
            {isActive ? 'You are ready for the next draw.' : 'Finish setup to unlock score entry.'}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-2)' }}>
            {isActive
              ? 'Track scores, prizes, and charity impact from one calm member hub.'
              : 'Activate your subscription and add all five scores to participate each month.'}
          </div>
        </div>
      </div>

      <nav className="nav-stack">
        {NAV.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            onClick={() => mobile && setMobileOpen(false)}
            className={({ isActive: active }) => `nav-item${active ? ' active' : ''}`}
          >
            <span className="nav-icon">{icon}</span>
            <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="shell-user">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="shell-avatar">{user?.avatarInitials}</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>
              {isActive ? 'Subscription active' : 'Subscription inactive'}
            </div>
          </div>
        </div>
        <button onClick={() => navigate('/subscribe')} className="btn btn-primary btn-sm">
          {isActive ? 'Manage Plan' : 'Activate Plan'}
        </button>
        <button onClick={handleLogout} className="btn btn-ghost btn-sm">Sign Out</button>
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
                <strong>Member Clubhouse</strong>
                <span>Scores, draws, winnings, settings</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className={`badge ${isActive ? 'badge-lime' : 'badge-amber'}`}>{isActive ? 'Active member' : 'Needs activation'}</span>
                <button onClick={() => navigate('/scores')} className="btn btn-ghost btn-sm">Add score</button>
              </div>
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
