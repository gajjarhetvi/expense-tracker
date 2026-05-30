export const selectEntries = (state) => state.expenses.entries;

export const selectTotals = (state) => {
    const entries = state.expenses.entries;
    let income = 0, expense = 0;

    for (const e of entries) {
        if (e.type === 'income') income += e.amount;
        else expense += e.amount;
      } 

      return {
        income,
        expense,
        balance: income - expense,
      };
    };
    export const selectByCategory = (state) => {
  const totals = {};
  for (const e of state.expenses.entries) {
    if (e.type !== 'expense') continue;
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  }

  return Object.entries(totals)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}