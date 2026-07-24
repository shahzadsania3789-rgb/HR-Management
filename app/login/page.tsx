'use client';

import React, { useState } from 'react';
import { 
  Building2, 
  Mail, 
  Lock, 
  Loader2, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Users,
  Briefcase
} from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Basic validation
    if (!email.trim() || !password.trim()) {
      setError('Please fill in both email and password fields.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Invalid credentials or authentication failed.');
      }

      // Successful login
      setSuccess('Login successful! Redirecting to dashboard...');
      
      if (data.token) {
        localStorage.setItem('authToken', data.token);
      } else {
        // Fallback mock token if backend returns token in alternate property
        localStorage.setItem("token", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);
      }

      // Redirect after a brief delay for UX feedback
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1000);

    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred during login. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-gray-50 font-sans text-gray-900">
      {/* Left Brand / Marketing Panel (Hidden on mobile, visible on lg+) */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#00a3cc] text-white p-12 flex-col justify-between relative overflow-hidden">
        {/* Background decorative circles */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-black/10 blur-3xl pointer-events-none"></div>

        {/* Top Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex items-center font-bold text-3xl tracking-wider">
            <span className="text-white text-4xl font-extrabold mr-1.5"></span>manez
          </div>
        </div>

        {/* Center Hero Content */}
        <div className="relative z-10 max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-cyan-100 text-xs font-semibold backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4" /> Enterprise HR Management Suite
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            Manage your workforce with intelligence & ease.
          </h1>
          <p className="text-cyan-100 text-sm lg:text-base leading-relaxed">
            Streamline employee records, payroll tracking, project assignments, and multi-branch operations securely from a centralized dashboard.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/20">
            <div>
              <div className="text-2xl font-bold">12+</div>
              <div className="text-xs text-cyan-100 mt-0.5">Global Hubs</div>
            </div>
            <div>
              <div className="text-2xl font-bold">500+</div>
              <div className="text-xs text-cyan-100 mt-0.5">Professionals</div>
            </div>
            <div>
              <div className="text-2xl font-bold">99.9%</div>
              <div className="text-xs text-cyan-100 mt-0.5">Uptime SLA</div>
            </div>
          </div>
        </div>

        {/* Footer quote */}
        <div className="relative z-10 text-xs text-cyan-200">
          © {new Date().getFullYear()} Manez HR Systems Inc. All rights reserved.
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-gray-100">
          
          {/* Mobile Logo Header */}
          <div className="flex lg:hidden items-center justify-center mb-8">
            <div className="flex items-center font-bold text-2xl tracking-wider text-[#00a3cc]">
              <span className="text-3xl font-extrabold mr-1"></span>manez
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">Welcome Back</h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2">
              Please enter your credentials to access your HR workspace.
            </p>
          </div>

          {/* Success Banner */}
          {success && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3 text-emerald-800 text-xs font-medium animate-fadeIn">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          {/* Error Banner */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-800 text-xs font-medium animate-fadeIn">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Work Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="email" 
                  required
                  placeholder="thomas.smith@manez.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-600">
                  Password
                </label>
                <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-xs font-semibold text-[#00a3cc] hover:underline">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00a3cc]/50 focus:bg-white transition-all text-gray-800 font-medium"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-gray-600">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#00a3cc] focus:ring-[#00a3cc]" />
                <span>Remember this device</span>
              </label>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3.5 bg-[#00a3cc] hover:bg-[#008fb3] text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-[#00a3cc]/20 flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Signup link */}
          <div className="mt-8 text-center text-xs sm:text-sm text-gray-500 border-t border-gray-100 pt-6">
            Dont have an account?{' '}
            <a 
              href="/signup" 
              className="font-bold text-[#00a3cc] hover:underline ml-1"
            >
              Sign Up
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}