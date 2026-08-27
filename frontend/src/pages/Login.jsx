import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl">
        <div
          className="hidden md:flex flex-col items-center justify-center p-10 text-white text-center"
          style={{
            background: 'linear-gradient(135deg, #6D28D9 0%, #C026D3 45%, #F43F5E 75%, #FB923C 100%)',
          }}
        >
          <img src="/logo.svg" alt="Samu" className="h-28 w-28 mb-6" />
          <h2 className="font-display text-3xl font-bold mb-2">Welcome back!</h2>
          <p className="text-white/80">Search once, shop everywhere.</p>
        </div>

        <div className="bg-[var(--color-card)] p-8 sm:p-10 flex flex-col justify-center">
          <h1 className="font-display text-2xl font-bold mb-1 text-[var(--color-ink)]">Login</h1>
          <p className="text-[var(--color-ink-muted)] text-sm mb-6">Good to see you again</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border border-[var(--color-line)] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--color-forest)] transition-shadow"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="border border-[var(--color-line)] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--color-forest)] transition-shadow"
            />
            {error && <p className="text-[var(--color-clay)] text-sm">{error}</p>}
            <button
              type="submit"
              className="text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #EC4899)' }}
            >
              Login
            </button>
            <p className="text-sm text-[var(--color-ink-muted)] text-center">
              No account?{' '}
              <Link to="/signup" className="text-[var(--color-forest)] font-medium underline">
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}