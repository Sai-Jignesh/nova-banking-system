
/* NOVA Bank - Form Validation Utilities */

const NovaValidators = {
    isRequired(value) {
        return String(value ?? "").trim().length > 0;
    },

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            String(email).trim()
        );
    },

    isValidPhone(phone) {
        return /^[6-9]\d{9}$/.test(String(phone).trim());
    },

    isValidAmount(amount) {
        const value = Number(amount);
        return Number.isFinite(value) && value > 0;
    },

    isValidAccountNumber(accountNumber) {
        return /^\d{9,18}$/.test(
            String(accountNumber).trim()
        );
    },

    isValidPassword(password) {
        return String(password).length >= 8;
    }
};

window.NovaValidators = NovaValidators;
