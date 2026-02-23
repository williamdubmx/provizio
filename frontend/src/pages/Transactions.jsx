import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import Header from '../components/Header';

export default function Transactions() {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [items, setItems] = useState([]);

  const fetchTransactions = async () => {
    const { data } = await api.get('/transactions');
    setItems(data.transactions);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const monthlyTotal = useMemo(() => {
    const now = new Date();
    const month = now.toISOString().slice(0, 7);
    return items
      .filter((i) => new Date(i.date).toISOString().slice(0, 7) === month)
      .reduce((acc, i) => acc + i.amount, 0);
  }, [items]);

  const onSubmit = async (e) => {
    e.preventDefault();
    await api.post('/transactions', { amount: Number(amount), description });
    setAmount('');
    setDescription('');
    fetchTransactions();
  };

  const exportCsv = async () => {
    const response = await api.get('/transactions/export.csv', { responseType: 'blob' });
    const url = window.URL.createObjectURL(response.data);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl p-6">
      <Header />

      <div className="grid gap-6 md:grid-cols-3">
        <form className="space-y-3 rounded-xl bg-white p-5 shadow-sm" onSubmit={onSubmit}>
          <h3 className="text-lg font-semibold">Ajouter un revenu</h3>
          <input
            className="w-full rounded border p-2"
            type="number"
            placeholder="Montant"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
          <input
            className="w-full rounded border p-2"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <button className="w-full rounded bg-blue-600 py-2 text-white">Calculer et enregistrer</button>
          <button type="button" className="w-full rounded bg-slate-900 py-2 text-white" onClick={exportCsv}>
            Export CSV
          </button>
          <p className="text-sm text-slate-500">Total du mois : {monthlyTotal.toFixed(2)} €</p>
        </form>

        <div className="md:col-span-2 rounded-xl bg-white p-5 shadow-sm">
          <h3 className="mb-3 text-lg font-semibold">Historique</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b text-left text-slate-500">
                  <th className="p-2">Date</th>
                  <th className="p-2">Description</th>
                  <th className="p-2">Montant</th>
                  <th className="p-2">TVA</th>
                  <th className="p-2">URSSAF</th>
                  <th className="p-2">Impôts</th>
                  <th className="p-2">Net</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="p-2">{new Date(item.date).toLocaleDateString()}</td>
                    <td className="p-2">{item.description}</td>
                    <td className="p-2">{item.amount.toFixed(2)} €</td>
                    <td className="p-2">{item.tva.toFixed(2)} €</td>
                    <td className="p-2">{item.urssaf.toFixed(2)} €</td>
                    <td className="p-2">{item.incomeTax.toFixed(2)} €</td>
                    <td className="p-2 font-semibold">{item.net.toFixed(2)} €</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
