import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Eye, EyeOff, CheckCircle } from 'lucide-react';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '', password2: '', level: 'Beginner', target_role: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.password2) { setError('Passwords do not match'); return; }
    setError(''); setLoading(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      const data = err.response?.data;
      setError(data?.email?.[0] || data?.username?.[0] || data?.password?.[0] || 'Registration failed.');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-950 dark:via-gray-900 dark:to-primary-950 px-6 py-12">
      <div className="w-full max-w-lg">
        <div className="flex items-center gap-2 justify-center mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
            <span className="text-white font-bold text-lg font-display">E</span>
          </div>
          <span className="font-display font-bold text-xl text-primary-600">EnglishPro AI</span>
        </div>

        <div className="card p-8">
          <h2 className="font-display font-bold text-2xl text-[var(--color-text)] mb-1">Start Learning Today 🚀</h2>
          <p className="text-[var(--color-muted)] text-sm mb-6">Create your free account and begin your English journey.</p>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 text-red-600 rounded-xl p-3 mb-4 text-sm">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-[var(--color-text)] mb-1 block">Username</label>
                <input type="text" className="input-field" placeholder="johndoe" required
                  value={form.username} onChange={e => setForm({...form, username: e.target.value})} />
              </div>
              <div>
                <label className="text-sm font-semibold text-[var(--color-text)] mb-1 block">Level</label>
                <select className="input-field" value={form.level} onChange={e => setForm({...form, level: e.target.value})}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-[var(--color-text)] mb-1 block">Email Address</label>
              <input type="email" className="input-field" placeholder="you@example.com" required
                value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            </div>
            <div>
              <label className="text-sm font-semibold text-[var(--color-text)] mb-1 block">Target Role (Optional)</label>
              <input type="text" className="input-field" placeholder="e.g. Software Engineer, Marketing Manager"
                value={form.target_role} onChange={e => setForm({...form, target_role: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-[var(--color-text)] mb-1 block">Password</label>
                <div className="relative">
                  <input type={showPwd ? 'text' : 'password'} className="input-field pr-10" placeholder="Min 6 chars" required
                    value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]">
                    {showPwd ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-[var(--color-text)] mb-1 block">Confirm Password</label>
                <input type="password" className="input-field" placeholder="Repeat password" required
                  value={form.password2} onChange={e => setForm({...form, password2: e.target.value})} />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2 mt-2">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><CheckCircle size={16} /> Create Account</>}
            </button>
          </form>
          <p className="text-center text-[var(--color-muted)] mt-4 text-sm">
            Already have an account? <Link to="/login" className="text-primary-600 font-semibold hover:underline">Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
