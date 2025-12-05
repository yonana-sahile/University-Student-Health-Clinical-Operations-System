import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import { Lock, User, ShieldCheck } from 'lucide-react';

export const LoginView: React.FC = () => {
  const { setActiveTab } = useClinic();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/token/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('mau_admin_token', data.access);
        setActiveTab('ADMIN'); // Route to Admin Dashboard on success
      } else {
        setError('Invalid username or password');
      }
    } catch (err) {
      setError('Server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="flex flex-col items-center mb-6">
          <div className="h-12 w-12 bg-teal-100 rounded-full flex items-center justify-center mb-3">
            <ShieldCheck className="w-6 h-6 text-teal-800" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Admin Login</h2>
          <p className="text-xs text-slate-500 mt-1">Secure access to MAU CareSync Management</p>
        </div>

        {error && <div className="mb-4 text-xs font-semibold text-rose-700 bg-rose-50 p-2.5 rounded border border-rose-200 text-center">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700">Username</label>
            <div className="relative mt-1">
              <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded border border-slate-200 pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                placeholder="Enter admin username"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">Password</label>
            <div className="relative mt-1">
              <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded border border-slate-200 pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
                placeholder="Enter password"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-teal-800 hover:bg-teal-900 text-white font-semibold py-2.5 rounded-md transition-colors text-sm disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Login to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};
