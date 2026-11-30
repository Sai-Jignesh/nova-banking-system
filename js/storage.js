
/* NOVA Bank - Local Storage Utilities */

const NovaStorage = {
    prefix: "nova_bank_",

    save(key, value) {
        try {
            localStorage.setItem(
                this.prefix + key,
                JSON.stringify(value)
            );
            return true;
        } catch (error) {
            console.error("Unable to save data:", error);
            return false;
        }
    },

    get(key, fallback = null) {
        try {
            const storedValue = localStorage.getItem(
                this.prefix + key
            );

            return storedValue === null
                ? fallback
                : JSON.parse(storedValue);
        } catch (error) {
            console.error("Unable to retrieve data:", error);
            return fallback;
        }
    },

    remove(key) {
        localStorage.removeItem(this.prefix + key);
    },

    clear() {
        Object.keys(localStorage)
            .filter(key => key.startsWith(this.prefix))
            .forEach(key => localStorage.removeItem(key));
    }
};

window.NovaStorage = NovaStorage;
