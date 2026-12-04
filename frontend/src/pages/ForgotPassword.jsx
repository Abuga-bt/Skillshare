import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.forgotPassword({ email });
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-2">Forgot password</h1>
      <p className="text-stone-500 text-sm mb-6">We'll email you a reset link if the account exists.</p>

      {done ? (
        <div className="card p-6 space-y-3">
          <p className="text-sm text-stone-700">
            If that email is registered, a reset link was sent. Check your inbox (and spam).
          </p>
          <p className="text-xs text-stone-400">
            If SMTP is not configured on the server, the link is printed in the backend logs.
          </p>
          <Link to="/login" className="text-teal-700 text-sm font-medium">Back to login</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="card p-6 space-y-4">
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div>
            <label className="text-sm text-stone-600 block mb-1">Email</label>
            <input
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-teal w-full" disabled={loading}>
            {loading ? 'Sending...' : 'Send reset link'}
          </button>
          <Link to="/login" className="block text-center text-sm text-stone-500">Back to login</Link>
        </form>
      )}
    </div>
  );
}
