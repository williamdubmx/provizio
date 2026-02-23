import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (mode === 'register') {
        await api.post('/auth/register', form);
        setMode('login');
      } else {
        const { data } = await api.post('/auth/login', form);
        login(data.token, data.user);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur inconnue');
    }
  };

  return (
    <main className="mx-auto mt-20 w-full max-w-md rounded-xl bg-white p-8 shadow-sm">
      <h1 className="mb-6 text-center text-2xl font-semibold">ProviziO</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'register' && (
          <input
            className="w-full rounded border p-2"
            placeholder="Nom"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        )}
        <input
          className="w-full rounded border p-2"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="w-full rounded border p-2"
          placeholder="Mot de passe"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="w-full rounded bg-blue-600 py-2 text-white" type="submit">
          {mode === 'login' ? 'Connexion' : 'Créer un compte'}
        </button>
      </form>
      <button
        className="mt-4 w-full text-sm text-slate-600"
        onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
      >
        {mode === 'login' ? 'Créer un compte' : 'J’ai déjà un compte'}
      </button>
    </main>
  );
}
