import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';
import { APP_CURRENCY, PLAN_OPTIONS, formatCurrency } from '../utils/billing';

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

export default function RegisterPage() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [charities, setCharities] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '', plan: 'monthly', charityId: '', charityContribution: 10 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/charities').then(setCharities).catch(() => {});
  }, []);

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const user = await register(form);
      toast.success('Account created. Complete your payment to activate the subscription.');
      navigate(user.role === 'admin' ? '/admin' : '/subscribe', { state: { plan: form.plan } });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-stage">
      <div className="auth-shell animate-fadeUp">
        <aside className="auth-panel auth-aside">
          <div className="stack-md">
            <Brand />
            <div className="stack-sm">
              <div className="section-kicker" style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.14)', color: 'var(--cream-50)' }}>
                New membership
              </div>
              <h1 className="display-md">Join the draw, support a cause, keep your game meaningful.</h1>
              <p style={{ color: 'rgba(255,255,255,0.82)', maxWidth: 420 }}>
                The underlying flow is the same three-step signup. We just gave it a warmer, more intentional presentation.
              </p>
            </div>
          </div>

          <div className="auth-note-card stack-sm">
            <div style={{ fontWeight: 700 }}>Journey overview</div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.88rem' }}>1. Account details</div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.88rem' }}>2. Pick a plan</div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.88rem' }}>3. Choose a charity</div>
          </div>
        </aside>

        <section className="auth-panel">
          <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
            {[1, 2, 3].map((item) => (
              <div key={item} style={{ flex: 1, height: 8, borderRadius: 999, background: item <= step ? 'linear-gradient(90deg, var(--pine-900), var(--terracotta))' : 'rgba(23, 51, 40, 0.08)' }} />
            ))}
          </div>

          {step === 1 && (
            <div className="stack-md">
              <div>
                <h2 style={{ fontSize: '2rem', marginBottom: 8 }}>Create your account</h2>
                <p className="text-muted">Step 1 of 3. Start with the member details we need.</p>
              </div>
              <div className="stack-md">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" type="text" placeholder="John Smith" value={form.name} onChange={(event) => set('name', event.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="john@example.com" value={form.email} onChange={(event) => set('email', event.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input className="form-input" type="password" placeholder="Minimum 8 characters" value={form.password} onChange={(event) => set('password', event.target.value)} required />
                </div>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    if (!form.name || !form.email || form.password.length < 8) {
                      toast.error('Please complete all fields and use at least 8 characters for the password.');
                      return;
                    }
                    setStep(2);
                  }}
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="stack-md">
              <div>
                <h2 style={{ fontSize: '2rem', marginBottom: 8 }}>Choose your plan</h2>
                <p className="text-muted">Step 2 of 3. Pick the membership that fits how you want to play.</p>
              </div>

              <div className="stack-sm">
                {PLAN_OPTIONS.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => set('plan', plan.id)}
                    className="card card-soft"
                    style={{
                      textAlign: 'left',
                      border: `1px solid ${form.plan === plan.id ? 'rgba(23, 51, 40, 0.26)' : 'rgba(23, 51, 40, 0.08)'}`,
                      background: form.plan === plan.id ? 'linear-gradient(180deg, rgba(47,107,79,0.08), rgba(255,255,255,0.84))' : undefined,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700 }}>{plan.label}</span>
                          {plan.popular && <span className="badge badge-lime">Popular</span>}
                        </div>
                        <div className="text-sm text-muted">{plan.note}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>{formatCurrency(plan.amount)}</div>
                        <div className="text-sm text-muted">{plan.period}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="card card-soft">
                <div className="text-sm text-muted">Payment happens in the next step through Razorpay. Your account remains inactive until payment is verified in {APP_CURRENCY}.</div>
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn btn-ghost" onClick={() => setStep(1)} style={{ flex: 1 }}>Back</button>
                <button className="btn btn-primary" onClick={() => setStep(3)} style={{ flex: 1 }}>Continue</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="stack-md">
              <div>
                <h2 style={{ fontSize: '2rem', marginBottom: 8 }}>Choose your charity</h2>
                <p className="text-muted">Step 3 of 3. Decide where your contribution goes.</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 260, overflowY: 'auto', paddingRight: 4 }}>
                {charities.map((charity) => (
                  <button
                    key={charity.id}
                    type="button"
                    onClick={() => set('charityId', charity.id)}
                    className="card card-soft"
                    style={{
                      padding: '14px 16px',
                      textAlign: 'left',
                      border: `1px solid ${form.charityId === charity.id ? 'rgba(93, 142, 155, 0.34)' : 'rgba(23, 51, 40, 0.08)'}`,
                      background: form.charityId === charity.id ? 'linear-gradient(180deg, rgba(93,142,155,0.12), rgba(255,255,255,0.86))' : undefined,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>{charity.name}</div>
                        <div className="text-sm text-muted">{charity.category}</div>
                      </div>
                      {form.charityId === charity.id && <span className="badge badge-teal">Selected</span>}
                    </div>
                  </button>
                ))}
              </div>

              <div className="form-group">
                <label className="form-label">Contribution Percentage</label>
                <div className="card card-soft" style={{ padding: 18 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <input type="range" min="10" max="50" value={form.charityContribution} onChange={(event) => set('charityContribution', Number(event.target.value))} style={{ flex: 1, accentColor: 'var(--teal)' }} />
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--teal)', minWidth: 48 }}>{form.charityContribution}%</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn btn-ghost" onClick={() => setStep(2)} style={{ flex: 1 }}>Back</button>
                <button className="btn btn-primary" onClick={handleSubmit} style={{ flex: 1 }} disabled={loading || !form.charityId}>
                  {loading ? <><div className="spinner" /> Creating...</> : 'Create Account'}
                </button>
              </div>
            </div>
          )}

          <p className="text-sm text-muted" style={{ marginTop: 20 }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--lime)', fontWeight: 700 }}>Sign in</Link>
          </p>
        </section>
      </div>
    </div>
  );
}
