import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

function Brand() {
  return (
    <Link to="/" className="brand-lockup">
      <span className="brand-mark" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </svg>
      </span>
      <span className="brand-wordmark">Swing<span>Master</span></span>
    </Link>
  );
}

export default function LoginPage() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handle = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success('Welcome back!');
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const applyDemo = (email, password) => setForm({ email, password });

  return (
    <div className="auth-stage">
      <div className="auth-shell animate-fadeUp">
        <aside className="auth-panel auth-aside">
          <div className="stack-md">
            <Brand />
            <div className="stack-sm">
              <div className="section-kicker" style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.14)', color: 'var(--cream-50)' }}>
                Member access
              </div>
              <h1 className="display-md">A calmer home for scores, draws, and giving.</h1>
              <p style={{ color: 'rgba(255,255,255,0.82)', maxWidth: 420 }}>
                Sign in to continue from your redesigned clubhouse dashboard without changing any of the app logic you already rely on.
              </p>
            </div>
          </div>

          <div className="auth-note-card stack-sm">
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>Demo access</div>
            <button type="button" className="btn btn-ghost btn-sm" style={{ justifyContent: 'flex-start', background: 'rgba(255,255,255,0.14)', color: 'var(--cream-50)', borderColor: 'rgba(255,255,255,0.12)' }} onClick={() => applyDemo('player@swingmaster.com', 'Player123!')}>
              Use Demo Player
            </button>
            <button type="button" className="btn btn-ghost btn-sm" style={{ justifyContent: 'flex-start', background: 'rgba(255,255,255,0.14)', color: 'var(--cream-50)', borderColor: 'rgba(255,255,255,0.12)' }} onClick={() => applyDemo('admin@swingmaster.com', 'Admin123!')}>
              Use Demo Admin
            </button>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'rgba(255,255,255,0.76)' }}>
              player@swingmaster.com / Player123!
              <br />
              admin@swingmaster.com / Admin123!
            </div>
          </div>
        </aside>

        <section className="auth-panel">
          <div className="stack-md">
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: 8 }}>Welcome back</h2>
              <p className="text-muted">Sign in to your account and pick up where you left off.</p>
            </div>

            <form onSubmit={handle} className="stack-md">
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" placeholder="your@email.com" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} required />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    className="form-input"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                    required
                  />
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowPassword((current) => !current)}>
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? <><div className="spinner" /> Signing in...</> : 'Sign In'}
              </button>
            </form>

            <div className="card card-soft">
              <div style={{ fontWeight: 700, marginBottom: 6 }}>What is waiting for you</div>
              <div className="text-muted text-sm">Track your latest five Stableford scores, watch the prize pool build, and keep tabs on the charity you support.</div>
            </div>

            <p className="text-sm text-muted">
              New here? <Link to="/register" style={{ color: 'var(--lime)', fontWeight: 700 }}>Create an account</Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
