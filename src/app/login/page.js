'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { setAuthCookie, MOCK_CREDENTIALS } from '@/lib/auth';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (email === MOCK_CREDENTIALS.email && password === MOCK_CREDENTIALS.password) {
      const token = 'mock_token_' + Date.now();
      setAuthCookie(token);
      toast.success('Login successful!');
      setTimeout(() => {
        router.push('/items');
      }, 1000);
    } else {
      setError('Invalid email or password');
      toast.error('Invalid credentials. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white border border-zinc-200 rounded-lg p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-zinc-900 rounded-lg flex items-center justify-center mx-auto mb-6">
              <span className="text-white font-medium text-lg">S</span>
            </div>
            <h2 className="text-2xl font-light text-zinc-900 mb-2">
              Welcome Back
            </h2>
            <p className="text-zinc-600 text-sm">
              Sign in to your account
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full px-3 py-2.5 border border-zinc-300 rounded-lg text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-colors"
                placeholder="admin@scic.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-zinc-700 mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="w-full px-3 py-2.5 border border-zinc-300 rounded-lg text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-colors"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div className="bg-zinc-50 border border-zinc-200 text-zinc-700 px-4 py-4 rounded-lg">
              <p className="text-sm font-medium mb-2">Demo Credentials:</p>
              <div className="space-y-1 text-sm">
                <p><strong>Email:</strong> admin@scic.com</p>
                <p><strong>Password:</strong> admin123</p>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-zinc-900 text-white py-3 px-4 rounded-lg font-medium hover:bg-zinc-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-zinc-300 border-t-white rounded-full animate-spin mr-2"></div>
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-zinc-600 text-sm">
              Don't have an account?{' '}
              <Link href="/" className="font-medium text-zinc-900 hover:text-zinc-700 transition-colors">
                Go back to homepage
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}