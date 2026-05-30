import { useSelector } from 'react-redux';
import { selectTotals } from '../features/expenses/selectors';
import { formatINR } from '../utils/currency';

export default function SummaryCards() {
  const { income, expense, balance } = useSelector(selectTotals);

  const cards = [
    { label: 'Income',    value: income,  color: 'text-green-600' },
    { label: 'Expense',  value: expense, color: 'text-red-500' },
    { label: 'Balance',   value: balance, color: balance >= 0 ? 'text-sky-700' : 'text-red-600' },
  ];

  return (
    <div className="grid grid-cols-3 gap-3 my-4">
      {cards.map((c) => (
        <div key={c.label} className="bg-white border border-sky-200 rounded-xl p-3 text-center">
          <p className="text-xs text-sky-500">{c.label}</p>
          <p className={"text-lg font-bold " + c.color}>{formatINR(c.value)}</p>
        </div>
      ))}
    </div>
  );
}