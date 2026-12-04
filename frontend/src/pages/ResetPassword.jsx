import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../api/client';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    if (!token) {
      setError('Missing reset token. Use the link from your email.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await api.resetPassword({ token, new_password: password });
      alert('Password reset. You can log in.');
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-2">Reset password</h1>
      <p className="text-stone-500 text-sm mb-6">Choose a new password for your account.</p>

      <form onSubmit={submit} className="card p-6 space-y-4">
        {error && <p className="text-sm text-red-500">{error}</p>}
        {!token && (
          <p className="text-sm text-amber-700 bg-amber-50 p-3 rounded-lg">
            No token in the URL. Open the full link from your email.
          </p>
        )}
        <div>
          <label className="text-sm text-stone-600 block mb-1">New password</label>
          <input
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>
        <div>
          <label className="text-sm text-stone-600 block mb-1">Confirm password</label>
          <input
            type="password"
            className="input"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
            minLength={6}
          />
        </div>
        <button type="submit" className="btn-teal w-full" disabled={loading || !token}>
          {loading ? 'Saving...' : 'Reset password'}
        </button>
        <Link to="/login" className="block text-center text-sm text-stone-500">Back to login</Link>
      </form>
    </div>
  );
}
