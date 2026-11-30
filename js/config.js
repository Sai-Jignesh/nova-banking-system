
/* NOVA Bank - Application Configuration */

const NovaConfig = {
    appName: "NOVA Bank",
    version: "1.0.0",
    environment: "development",

    currency: {
        code: "INR",
        symbol: "₹",
        locale: "en-IN"
    },

    dateFormat: {
        locale: "en-IN",
        day: "2-digit",
        month: "short",
        year: "numeric"
    },

    features: {
        dashboard: true,
        transactions: true,
        transfers: true,
        analytics: true,
        notifications: true
    },

    isDemo: true
};

window.NovaConfig = Object.freeze(NovaConfig);
