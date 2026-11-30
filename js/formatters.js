
/* NOVA Bank - Formatting Utilities */

const NovaFormatters = {
    formatCurrency(amount) {
        const value = Number(amount);

        if (!Number.isFinite(value)) {
            return "₹0.00";
        }

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(value);
    },

    formatDate(date) {
        const value = new Date(date);

        if (Number.isNaN(value.getTime())) {
            return "Invalid date";
        }

        return new Intl.DateTimeFormat("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }).format(value);
    },

    formatPercentage(value) {
        const number = Number(value);

        if (!Number.isFinite(number)) {
            return "0.00%";
        }

        return `${number.toFixed(2)}%`;
    }
};

window.NovaFormatters = NovaFormatters;
