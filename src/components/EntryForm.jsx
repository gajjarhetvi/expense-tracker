import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addEntry } from '../features/expenses/expensesSlice';
import { validateEntry } from '../utils/validate';
import { CATEGORIES } from '../constants/categories';

const EMPTY = { type: 'expense', title: '', amount: '', category: 'Food' };

export default function EntryForm() {
  const dispatch = useDispatch();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const update = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateEntry(form);
    if (Object.keys(found).length > 0) { setErrors(found); return; }
    dispatch(addEntry(form));
    setForm(EMPTY);
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="bg-secondary-subtle  border border-sky-200 rounded-xl p-4 space-y-3">
      <div className="flex gap-2">
        {['expense', 'income'].map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => setForm({ ...form, type: t })}
            className={"flex-1 py-2 rounded-lg capitalize " +
              (form.type === t ? 'bg-sky-600 text-white' : 'bg-sky-100 text-sky-700')}
          >
            {t}
          </button>
        ))}
      </div>

      <div>
        <input
          value={form.title}
          onChange={update('title')}
          placeholder="Title"
          className="w-full border border-sky-300 rounded-lg p-2"
        />
        {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
      </div>

      <div className="flex gap-2">
        <div className="flex-1">
          <input
            type="number"
            value={form.amount}
            onChange={update('amount')}
            placeholder="Amount "
            className="w-full border border-sky-300 rounded-lg p-2"
          />
          {errors.amount && <p className="text-red-500 text-sm">{errors.amount}</p>}
        </div>
        <select
          value={form.category}
          onChange={update('category')}
          className="border border-sky-300 rounded-lg p-2"
        >
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <button className="w-full bg-sky-600 text-white py-2 rounded-lg">
        Add Entry
      </button>
    </form>
  );
}