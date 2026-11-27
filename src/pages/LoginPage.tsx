import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Info, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AuthContext';
import { DEMO_USERS } from '../data/seedData';

export const LoginPage: React.FC = () => {
  const { login, loginDemoAccount, isSupabaseMode } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await login(email, password);
      if (result.ok) {
        setSuccess('Signed in successfully. Redirecting to your workspace...');
        setTimeout(() => navigate(from, { replace: true }), 350);
      } else {
        setError(result.error || 'Unable to sign in.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickDemo = async (userId: string, destination: string) => {
    setError('');
    setSubmitting(true);
    try {
      await loginDemoAccount(userId);
      setSuccess('Demo profile loaded. Redirecting...');
      setTimeout(() => navigate(destination, { replace: true }), 250);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-12rem)] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
          <h1 className="font-display text-2xl font-bold text-[#0A192F]">
            Sign In to TalentBridge
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Access your dashboard, skills portfolio, job applications, and mentorship requests.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div
              role="status"
              className="mt-5 p-3.5 rounded-lg bg-teal-50 border border-teal-200 text-sm text-teal-900 flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.org"
                required
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full px-3.5 py-2.5 pr-11 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 rounded"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg transition-colors"
            >
              {submitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <p className="text-sm text-slate-600 mt-6 pt-5 border-t border-slate-200">
            New to TalentBridge?{' '}
            <Link to="/register" className="font-semibold text-[#1D4ED8] hover:underline">
              Create your profile
            </Link>
          </p>
        </div>

        {/* Mode & Demo Account Panel */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0A192F] mb-2">
              {isSupabaseMode ? (
                <ShieldCheck className="w-4 h-4 text-teal-700" aria-hidden="true" />
              ) : (
                <Info className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
              )}
              <span>{isSupabaseMode ? 'Hosted Supabase Mode Active' : 'Self-Contained Demo Mode'}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isSupabaseMode
                ? 'Authentication and user data are secured by Supabase Auth and PostgreSQL Row Level Security.'
                : 'No external database credentials are configured. Demo data and profiles are stored locally in your browser via localStorage and are not shared across devices or presented as server-side authentication.'}
            </p>
          </div>

          {!isSupabaseMode && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              <h2 className="font-display text-sm font-bold text-[#0A192F]">
                Instant Demonstration Profiles
              </h2>
              <p className="text-xs text-slate-500">
                Select a demonstration persona to inspect workflows immediately:
              </p>

              <div className="space-y-2.5 pt-1">
                {DEMO_USERS.map((demo) => {
                  const isAdmin = demo.role === 'admin';
                  return (
                    <button
                      key={demo.id}
                      type="button"
                      disabled={submitting}
                      onClick={() =>
                        handleQuickDemo(demo.id, isAdmin ? '/admin' : '/dashboard')
                      }
                      className="w-full text-left p-3 rounded-lg border border-slate-200 hover:border-[#1D4ED8] hover:bg-blue-50/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0A192F]">
                          {demo.fullName}
                        </span>
                        <span className="text-xs font-mono text-[#1D4ED8] capitalize">
                          {demo.role.replace('_', ' ')}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{demo.email}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
