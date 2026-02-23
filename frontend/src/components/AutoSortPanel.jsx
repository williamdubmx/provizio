export default function AutoSortPanel({ values }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">Répartition automatique</h3>
      <ul className="space-y-2 text-sm">
        <li className="flex justify-between"><span>TVA</span><span>{values.tva.toFixed(2)} €</span></li>
        <li className="flex justify-between"><span>URSSAF</span><span>{values.urssaf.toFixed(2)} €</span></li>
        <li className="flex justify-between"><span>Impôts</span><span>{values.incomeTax.toFixed(2)} €</span></li>
        <li className="flex justify-between border-t pt-2 font-semibold"><span>Net disponible</span><span>{values.net.toFixed(2)} €</span></li>
      </ul>
    </div>
  );
}
