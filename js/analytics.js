
/* NOVA Bank - Transaction Analytics */

const NovaAnalytics = {
    getSummary() {
        const income = NovaTransactions.getTotalByType("income");
        const expenses = NovaTransactions.getTotalByType("expense");

        return {
            totalIncome: income,
            totalExpenses: expenses,
            netSavings: income - expenses,
            transactionCount: NovaTransactions.records.length
        };
    },

    getExpenseBreakdown() {
        const expenses = NovaTransactions.records.filter(
            transaction => transaction.type === "expense"
        );

        return expenses.reduce((breakdown, transaction) => {
            const category = transaction.category;

            breakdown[category] =
                (breakdown[category] || 0) + transaction.amount;

            return breakdown;
        }, {});
    },

    getLargestExpense() {
        const expenses = NovaTransactions.records.filter(
            transaction => transaction.type === "expense"
        );

        if (expenses.length === 0) {
            return null;
        }

        return expenses.reduce((largest, transaction) =>
            transaction.amount > largest.amount ? transaction : largest
        );
    }
};

window.NovaAnalytics = NovaAnalytics;
