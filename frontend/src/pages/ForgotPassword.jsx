import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-950 dark:via-gray-900 dark:to-primary-950 px-6">
      <div className="w-full max-w-md">
        <Link to="/login" className="flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-primary-600 mb-8">
          <ArrowLeft size={16} /> Back to Login
        </Link>
        <div className="card p-8">
          <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4">
            <Mail size={22} className="text-primary-600" />
          </div>
          <h2 className="font-display font-bold text-2xl text-[var(--color-text)] mb-2">Forgot Password?</h2>
          <p className="text-[var(--color-muted)] text-sm mb-6">Enter your email and we'll send reset instructions.</p>
          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="email" className="input-field" placeholder="your@email.com" required value={email} onChange={e => setEmail(e.target.value)} />
              <button type="submit" className="btn-primary w-full py-3">Send Reset Link</button>
            </form>
          ) : (
            <div className="text-center py-4">
              <div className="text-4xl mb-3">📬</div>
              <p className="text-[var(--color-text)] font-semibold mb-1">Email Sent!</p>
              <p className="text-[var(--color-muted)] text-sm mb-4">Check your inbox for reset instructions.</p>
              <Link to="/login" className="text-primary-600 text-sm font-semibold hover:underline">Return to Login</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
