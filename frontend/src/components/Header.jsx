import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="mb-6 flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">ProviziO</h1>
        <p className="text-sm text-slate-500">Pilotage fiscal des indépendants</p>
      </div>
      <div className="flex items-center gap-4">
        <nav className="flex gap-3 text-sm">
          <Link className="text-slate-700 hover:text-blue-700" to="/dashboard">
            Dashboard
          </Link>
          <Link className="text-slate-700 hover:text-blue-700" to="/transactions">
            Transactions
          </Link>
        </nav>
        <span className="text-sm text-slate-600">{user?.name}</span>
        <button className="rounded bg-slate-900 px-3 py-2 text-sm text-white" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
}
