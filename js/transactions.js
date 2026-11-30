
/* NOVA Bank - Sample Transaction Data */

const NovaTransactions = {
    records: [
        {
            id: "TXN1001",
            description: "Amazon Shopping",
            category: "Shopping",
            type: "expense",
            amount: 2499,
            date: "2026-11-30",
            status: "Completed"
        },
        {
            id: "TXN1002",
            description: "Monthly Salary",
            category: "Salary",
            type: "income",
            amount: 75000,
            date: "2026-11-28",
            status: "Completed"
        },
        {
            id: "TXN1003",
            description: "Electricity Bill",
            category: "Utilities",
            type: "expense",
            amount: 1850,
            date: "2026-11-26",
            status: "Completed"
        },
        {
            id: "TXN1004",
            description: "Restaurant Payment",
            category: "Food",
            type: "expense",
            amount: 1200,
            date: "2026-11-24",
            status: "Completed"
        }
    ],

    getRecent(limit = 5) {
        return [...this.records]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, limit);
    },

    getByCategory(category) {
        return this.records.filter(
            transaction => transaction.category === category
        );
    },

    getTotalByType(type) {
        return this.records
            .filter(transaction => transaction.type === type)
            .reduce((total, transaction) => total + transaction.amount, 0);
    }
};

window.NovaTransactions = NovaTransactions;
