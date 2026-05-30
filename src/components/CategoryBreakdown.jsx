import { useSelector } from 'react-redux';
import { selectByCategory } from '../features/expenses/selectors';
import { formatINR } from '../utils/currency';

export default function CategoryBreakdown() {
  const rows = useSelector(selectByCategory);
  if (rows.length === 0) return null;

  const max = rows[0].amount;    

  return (
    <div className="bg-white border border-sky-200 rounded-xl p-4 my-4">
      <h3 className="font-bold text-sky-700 mb-2">Spending by Category</h3>
      {rows.map((r) => (
        <div key={r.category} className="mb-2">
          <div className="flex justify-between text-sm">
            <span>{r.category}</span>
            <span className="font-semibold">{formatINR(r.amount)}</span>
          </div>
          <div className="h-2 bg-sky-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-500"
              style={{ width: `${(r.amount / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}