import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, Eye, EyeOff, Zap } from 'lucide-react';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please check your credentials.');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-950 dark:via-gray-900 dark:to-primary-950">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-center px-16 w-1/2 bg-gradient-to-br from-primary-600 to-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="absolute text-6xl opacity-20 font-display"
              style={{ left: `${Math.random()*100}%`, top: `${Math.random()*100}%`, transform: 'rotate(-15deg)' }}>
              {['A','B','C','D','E','F'][i%6]}
            </div>
          ))}
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <span className="text-white font-bold text-2xl font-display">E</span>
            </div>
            <div>
              <div className="text-white font-display font-bold text-xl">EnglishPro AI</div>
              <div className="text-primary-200 text-sm">Your Learning Partner</div>
            </div>
          </div>
          <h1 className="font-display font-bold text-4xl text-white mb-4 leading-tight">
            Master English.<br />Ace Your Interviews.
          </h1>
          <p className="text-primary-200 text-lg mb-10 leading-relaxed">
            AI-powered platform for students and job seekers to build English fluency and interview confidence.
          </p>
          <div className="space-y-4">
            {[['📚', '10,000+ Vocabulary Words'],['✏️', 'Comprehensive Grammar Lessons'],['🎯', 'Real Interview Practice'],['🏆', 'Gamified Learning Experience']].map(([emoji, text]) => (
              <div key={text} className="flex items-center gap-3 text-white/90">
                <span className="text-xl">{emoji}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center">
              <span className="text-white font-bold font-display">E</span>
            </div>
            <span className="font-display font-bold text-primary-600">EnglishPro AI</span>
          </div>

          <h2 className="font-display font-bold text-3xl text-[var(--color-text)] mb-2">Welcome back! 👋</h2>
          <p className="text-[var(--color-muted)] mb-8">Continue your English learning journey.</p>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-xl p-4 mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-semibold text-[var(--color-text)] mb-1.5 block">Email Address</label>
              <input type="email" className="input-field" placeholder="you@example.com" required
                value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            </div>
            <div>
              <label className="text-sm font-semibold text-[var(--color-text)] mb-1.5 block">Password</label>
              <div className="relative">
                <input type={showPwd ? 'text' : 'password'} className="input-field pr-10" placeholder="••••••••" required
                  value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]">
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm text-primary-600 hover:underline">Forgot password?</Link>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Zap size={16} /> Sign In</>}
            </button>
          </form>

          <p className="text-center text-[var(--color-muted)] mt-6 text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 font-semibold hover:underline">Create account →</Link>
          </p>

          <div className="mt-6 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl border border-primary-100 dark:border-primary-800">
            <p className="text-xs text-primary-600 font-semibold mb-1">Demo Account</p>
            <p className="text-xs text-[var(--color-muted)]">Email: demo@englishpro.com | Password: demo123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
