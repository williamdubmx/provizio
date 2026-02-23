import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import api from '../services/api';
import Header from '../components/Header';
import CardBalance from '../components/CardBalance';
import AutoSortPanel from '../components/AutoSortPanel';

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/stats').then((res) => setStats(res.data));
  }, []);

  if (!stats) return <p className="p-8">Chargement...</p>;

  return (
    <div className="mx-auto max-w-6xl p-6">
      <Header />

      <section className="grid gap-4 md:grid-cols-4">
        <CardBalance title="Solde net disponible" amount={stats.totals.net} accent="bg-emerald-500" />
        <CardBalance title="TVA isolée" amount={stats.totals.tva} />
        <CardBalance title="URSSAF isolé" amount={stats.totals.urssaf} accent="bg-amber-500" />
        <CardBalance title="Impôts isolés" amount={stats.totals.incomeTax} accent="bg-rose-500" />
      </section>

      <section className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="col-span-2 rounded-xl bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold">Revenus mensuels</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.monthly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <AutoSortPanel values={stats.totals} />
      </section>
    </div>
  );
}
