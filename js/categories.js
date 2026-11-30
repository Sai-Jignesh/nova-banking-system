
/* NOVA Bank - Transaction Categories */

const NovaCategories = {
    income: [
        "Salary",
        "Business",
        "Investment",
        "Refund",
        "Other Income"
    ],

    expenses: [
        "Food",
        "Shopping",
        "Transport",
        "Utilities",
        "Entertainment",
        "Healthcare",
        "Education",
        "Rent",
        "Travel",
        "Other Expense"
    ],

    transfers: [
        "Own Account Transfer",
        "Bank Transfer",
        "UPI Transfer"
    ],

    getAll() {
        return [
            ...this.income,
            ...this.expenses,
            ...this.transfers
        ];
    }
};

window.NovaCategories = NovaCategories;
