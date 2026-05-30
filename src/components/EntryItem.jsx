import { useDispatch } from 'react-redux';
import { deleteEntry } from '../features/expenses/expensesSlice';
import { formatINR } from '../utils/currency';

export default function EntryItem({ entry }) {
  const dispatch = useDispatch();
  const isIncome = entry.type === 'income';

  return (
    <li className="flex items-center justify-between bg-white border border-sky-200 rounded-lg p-3">
      <div>
        <p className="font-medium">{entry.title}</p>
        <p className="text-xs text-sky-400">{entry.category} · {entry.date}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className={isIncome ? 'text-green-600 font-semibold' : 'text-red-500 font-semibold'}>
          {isIncome ? '+' : '−'}{formatINR(entry.amount)}
        </span>
        <button onClick={() => dispatch(deleteEntry(entry.id))} className="text-red-400 text-sm">
          ✕
        </button>
      </div>
    </li>
  );
}