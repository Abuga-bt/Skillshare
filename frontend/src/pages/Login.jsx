import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api.login({ email, password });
      login(data.token, data.user);
      navigate('/browse');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="card p-8 w-full max-w-md shadow-md">
        <div className="text-center mb-6">
          <div className="font-display font-bold text-2xl mb-1">
            Skill<span className="text-teal-600">Share</span>
          </div>
          <p className="text-stone-400 text-sm">Log in to continue</p>
        </div>
        {error && <div className="bg-red-50 text-red-600 text-sm px-3 py-2 rounded-xl mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-stone-600 block mb-1">Email</label>
            <input type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="text-sm text-stone-600 block mb-1">Password</label>
            <input type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div className="text-right">
            <Link to="/forgot-password" className="text-sm text-teal-700 hover:underline">Forgot password?</Link>
          </div>
          <button type="submit" className="btn-teal w-full py-3" disabled={loading}>
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-stone-400">
          No account? <Link to="/register" className="text-teal-600 font-medium hover:underline">Sign up</Link>
        </p>
        <div className="mt-5 p-3 bg-teal-50 rounded-xl text-xs text-teal-800">
          <strong>Demo:</strong> jane@example.com · password123
        </div>
      </div>
    </div>
  );
}
