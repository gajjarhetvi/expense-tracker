import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  entries: [],   
};

const expensesSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    addEntry: {
      reducer(state, action) {
        state.entries.unshift(action.payload);
      },
      prepare({ type, title, amount, category, date }) {
        return {
          payload: {
            id: nanoid(),
            type,                          // 'income' | 'expense'
            title: title.trim(),
            amount: Number(amount),        // store as a real number
            category,
            date: date || new Date().toISOString().slice(0, 10),
          },
        };
      },
    },

    deleteEntry(state, action) {
      state.entries = state.entries.filter(e => e.id !== action.payload);
    },

    editEntry(state, action) {
      const { id, title, amount, category, type } = action.payload;
      const entry = state.entries.find(e => e.id === id);
      if (entry) {
        entry.title = title.trim();
        entry.amount = Number(amount);
        entry.category = category;
        entry.type = type;
      }
    },
  },
});

export const { addEntry, deleteEntry, editEntry } = expensesSlice.actions;
export default expensesSlice.reducer;