import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateEmail, validatePassword } from '../utils/validation';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast } = useToast();

  const submit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!validateEmail(email)) {
      setError('Invalid email format');
      return;
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (isRegister && !name) {
      setError('Name is required');
      return;
    }

    try {
      setLoading(true);
      if (isRegister) {
        const res = await api.post('/api/users/register', { name, email, password });
        login({ token: res.data.token, user: res.data.user });
        addToast('Account created successfully!', 'success');
        if (res.data.user.role === 'admin') navigate('/admin');
        else navigate('/');
      } else {
        const res = await api.post('/api/users/login', { email, password });
        login({ token: res.data.token, user: res.data.user });
        addToast('Login successful!', 'success');
        if (res.data.user.role === 'admin') navigate('/admin');
        else navigate('/');
      }
    } catch (err) {
      const msg = err?.response?.data?.error || 'Authentication failed';
      setError(msg);
      addToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">{isRegister ? 'Create account' : 'Login'}</h2>
      <form onSubmit={submit} className="space-y-4">
        {isRegister && (
          <div>
            <label className="block text-sm">Name</label>
            <input value={name} onChange={e => setName(e.target.value)} className="w-full p-2 border rounded" />
          </div>
        )}

        <div>
          <label className="block text-sm">Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm">Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        {error && <div className="text-red-600">{error}</div>}
        <div className="flex items-center gap-4">
          <button type="submit" className="bg-brand text-white px-4 py-2 rounded" disabled={loading}>{loading ? 'Loading...' : isRegister ? 'Create' : 'Sign in'}</button>
          <button type="button" className="text-sm text-gray-600 underline" onClick={() => { setIsRegister(!isRegister); setError(null); }} disabled={loading}>
            {isRegister ? 'Have an account? Sign in' : "Don't have an account? Create one"}
          </button>
        </div>
      </form>
    </div>
  );
}
