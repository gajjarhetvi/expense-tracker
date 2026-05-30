import EntryForm from './components/EntryForm';
import SummaryCards from './components/SummaryCards';
import CategoryBreakdown from './components/CategoryBreakdown';
import EntryList from './components/EntryList';

export default function App() {
  return (
    <div className="min-h-screen bg-sky-50 py-10 px-4">
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl font-bold text-sky-700 mb-4">
          Expense Tracker
        </h1>
        <EntryForm />
        <SummaryCards />
        <CategoryBreakdown />
        <EntryList />
      </div>
    </div>
  );
}