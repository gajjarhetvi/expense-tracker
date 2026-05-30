import { CATEGORIES } from "../constants/categories";

export function validateEntry({ title, amount, category, type }) {
    const errors = {};

    if(!title || !title.trim()) {
        errors.title = 'Title is required';
    }

    const num = Number(amount);
    if(amount === '' || Number.isNaN(num)) {
        errors.amount = 'Enter a valid number';
    } else if (num <= 0) {
        errors.amount = 'Amount must be > 0';
    } else if (num > 10000000) {
        errors.amount = 'Amount too large';
    }

    if(!CATEGORIES.includes(category)) {
        errors.category = 'Pick a Category';
    }

    if(type !== 'income' && type !== 'expense') {
        errors.type = 'Pick income or expense';
    }

    return errors;
}