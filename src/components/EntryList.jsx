import { useSelector } from 'react-redux';
import { selectEntries } from '../features/expenses/selectors';
import EntryItem from './EntryItem';

export default function EntryList() {
  const entries = useSelector(selectEntries);
  if (entries.length === 0) {
    return <p className="text-center text-sky-400 py-6">No entries yet </p>;
  }
  return (
    <ul className="space-y-2">
      {entries.map((e) => <EntryItem key={e.id} entry={e} />)}
    </ul>
  );
}