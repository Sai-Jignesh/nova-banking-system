
/* NOVA Bank - Transaction Filtering Utilities */

const NovaTransactionFilters = {
    search(query) {
        const keyword = String(query).trim().toLowerCase();

        if (!keyword) {
            return [...NovaTransactions.records];
        }

        return NovaTransactions.records.filter(transaction =>
            transaction.description.toLowerCase().includes(keyword) ||
            transaction.category.toLowerCase().includes(keyword) ||
            transaction.id.toLowerCase().includes(keyword)
        );
    },

    filterByType(type) {
        return NovaTransactions.records.filter(
            transaction => transaction.type === type
        );
    },

    filterByCategory(category) {
        return NovaTransactions.records.filter(
            transaction => transaction.category === category
        );
    },

    filterByStatus(status) {
        return NovaTransactions.records.filter(
            transaction => transaction.status === status
        );
    }
};

window.NovaTransactionFilters = NovaTransactionFilters;

