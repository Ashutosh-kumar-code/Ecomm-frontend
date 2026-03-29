import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Eye, EyeOff, Coffee, ArrowRight, User, Mail, Lock } from 'lucide-react';
import { register, clearError } from '../redux/authSlice';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
    return () => dispatch(clearError());
  }, [isAuthenticated, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      return; // Error handled by inline validation
    }
    dispatch(register({
      name: form.name,
      email: form.email,
      password: form.password,
    }));
  };

  const fieldStyle = {
    width: '100%', padding: '12px 16px',
    border: '1.5px solid rgba(141,110,99,0.25)', borderRadius: 12,
    fontSize: 14, color: '#3E2723', outline: 'none',
    transition: 'border-color 0.2s', boxSizing: 'border-box',
    background: 'white',
  };

  return (
    <div style={{
      minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #EFEBE9 0%, #F5F5DC 100%)',
      padding: 24,
    }}>
      <div style={{ display: 'flex', width: '100%', maxWidth: 900, borderRadius: 28, overflow: 'hidden', boxShadow: '0 30px 80px rgba(62,39,35,0.18)' }}>

        {/* Left Panel */}
        <div style={{
          flex: 1, background: 'linear-gradient(155deg, #3E2723 0%, #5D4037 60%, #8D6E63 100%)',
          padding: '60px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center',
          minWidth: 0,
        }} className="auth-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 40 }}>
            <div style={{
              width: 38, height: 38, background: 'rgba(245,245,220,0.2)',
              borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Coffee size={20} color="#F5F5DC" />
            </div>
            <span style={{ color: '#F5F5DC', fontWeight: 800, fontSize: 18 }}>LuminaStore</span>
          </div>
          <h2 style={{ color: '#F5F5DC', fontSize: 32, fontWeight: 900, lineHeight: 1.2, marginBottom: 16 }}>
            Join the<br />Community!
          </h2>
          <p style={{ color: 'rgba(245,245,220,0.7)', fontSize: 14, lineHeight: 1.8, maxWidth: 280 }}>
            Create your free account and unlock exclusive member discounts, early access to new arrivals, and a personalised shopping experience.
          </p>
          <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {['✦ Exclusive member deals', '✦ Order tracking & history', '✦ Saved wishlists', '✦ Priority customer support'].map(t => (
              <div key={t} style={{ color: 'rgba(245,245,220,0.85)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel */}
        <div style={{ flex: 1, background: 'white', padding: '60px 48px', minWidth: 0, overflowY: 'auto' }}>
          <h3 style={{ fontSize: 24, fontWeight: 800, color: '#3E2723', marginBottom: 6 }}>Create Account</h3>
          <p style={{ color: '#8D6E63', fontSize: 13, marginBottom: 28 }}>
            Already a member?{' '}
            <Link to="/login" style={{ color: '#5D4037', fontWeight: 700, textDecoration: 'none' }}>Sign in →</Link>
          </p>

          {error && (
            <div style={{
              background: '#FFF3F3', border: '1px solid #ffcdd2',
              borderRadius: 12, padding: '12px 16px', marginBottom: 20,
              color: '#c62828', fontSize: 13,
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {/* Name */}
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#5D4037', display: 'block', marginBottom: 6, letterSpacing: '0.05em' }}>FULL NAME</label>
              <div style={{ position: 'relative' }}>
                <User size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#BCAAA4' }} />
                <input
                  type="text" placeholder="John Doe" value={form.name} required
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  style={{ ...fieldStyle, paddingLeft: 38 }}
                  onFocus={e => e.target.style.borderColor = '#5D4037'}
                  onBlur={e => e.target.style.borderColor = 'rgba(141,110,99,0.25)'}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#5D4037', display: 'block', marginBottom: 6, letterSpacing: '0.05em' }}>EMAIL ADDRESS</label>
              <div style={{ position: 'relative' }}>
                <Mail size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#BCAAA4' }} />
                <input
                  type="email" placeholder="you@example.com" value={form.email} required
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  style={{ ...fieldStyle, paddingLeft: 38 }}
                  onFocus={e => e.target.style.borderColor = '#5D4037'}
                  onBlur={e => e.target.style.borderColor = 'rgba(141,110,99,0.25)'}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#5D4037', display: 'block', marginBottom: 6, letterSpacing: '0.05em' }}>PASSWORD</label>
              <div style={{ position: 'relative' }}>
                <Lock size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#BCAAA4' }} />
                <input
                  type={showPass ? 'text' : 'password'} placeholder="Min. 8 characters" value={form.password} required
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  style={{ ...fieldStyle, paddingLeft: 38, paddingRight: 44 }}
                  onFocus={e => e.target.style.borderColor = '#5D4037'}
                  onBlur={e => e.target.style.borderColor = 'rgba(141,110,99,0.25)'}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{
                  position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: '#8D6E63',
                }}>
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#5D4037', display: 'block', marginBottom: 6, letterSpacing: '0.05em' }}>CONFIRM PASSWORD</label>
              <div style={{ position: 'relative' }}>
                <Lock size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#BCAAA4' }} />
                <input
                  type={showPass ? 'text' : 'password'} placeholder="Repeat your password" value={form.confirm} required
                  onChange={e => setForm({ ...form, confirm: e.target.value })}
                  style={{
                    ...fieldStyle, paddingLeft: 38,
                    borderColor: form.confirm && form.confirm !== form.password ? '#e57373' : 'rgba(141,110,99,0.25)',
                  }}
                  onFocus={e => e.target.style.borderColor = '#5D4037'}
                  onBlur={e => e.target.style.borderColor = form.confirm !== form.password ? '#e57373' : 'rgba(141,110,99,0.25)'}
                />
              </div>
              {form.confirm && form.confirm !== form.password && (
                <p style={{ fontSize: 11, color: '#c62828', marginTop: 4 }}>Passwords don't match</p>
              )}
            </div>

            <button type="submit" disabled={loading} style={{
              background: loading ? '#8D6E63' : 'linear-gradient(135deg, #3E2723, #5D4037)',
              color: '#F5F5DC', border: 'none', borderRadius: 12,
              padding: '14px', fontWeight: 700, fontSize: 15, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'all 0.2s', boxShadow: '0 6px 20px rgba(62,39,35,0.2)', marginTop: 4,
            }}>
              {loading ? 'Creating account...' : (<>Create Account <ArrowRight size={16} /></>)}
            </button>

            <p style={{ textAlign: 'center', fontSize: 11, color: '#BCAAA4', lineHeight: 1.6 }}>
              By creating an account you agree to our{' '}
              <a href="#" style={{ color: '#8D6E63', textDecoration: 'none' }}>Terms of Service</a>{' '}
              &amp;{' '}
              <a href="#" style={{ color: '#8D6E63', textDecoration: 'none' }}>Privacy Policy</a>.
            </p>
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) { .auth-panel { display: none; } }
      `}</style>
    </div>
  );
}
