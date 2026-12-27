
/* NOVA Bank - Account Management */

const NovaAccounts = {
    records: [
        {
            id: "ACC7190",
            name: "Savings Account",
            accountNumber: "7190",
            type: "Savings",
            balance: 525000,
            currency: "INR",
            status: "Active"
        },
        {
            id: "ACC8241",
            name: "Current Account",
            accountNumber: "8241",
            type: "Current",
            balance: 220250,
            currency: "INR",
            status: "Active"
        },
        {
            id: "ACC5623",
            name: "Fixed Deposit",
            accountNumber: "5623",
            type: "Fixed Deposit",
            balance: 100000,
            currency: "INR",
            status: "Active"
        }
    ],

    getTotalBalance() {
        return this.records.reduce(
            (total, account) => total + account.balance,
            0
        );
    },

    getAccountById(id) {
        return this.records.find(
            account => account.id === id
        ) || null;
    },

    getActiveAccounts() {
        return this.records.filter(
            account => account.status === "Active"
        );
    },

    getAccountCount() {
        return this.records.length;
    }
};

window.NovaAccounts = NovaAccounts;
