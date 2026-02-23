export default function CardBalance({ title, amount, accent = 'bg-blue-600' }) {
  return (
    <article className="rounded-xl bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm text-slate-500">{title}</h3>
        <span className={`h-2 w-2 rounded-full ${accent}`} />
      </div>
      <p className="text-2xl font-semibold text-slate-900">{amount.toFixed(2)} €</p>
    </article>
  );
}
