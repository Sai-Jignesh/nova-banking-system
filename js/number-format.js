
/* NOVA Bank - Number Formatting Utility */

const NovaNumberFormat = {
    format(number) {
        return new Intl.NumberFormat("en-IN").format(
            Number(number) || 0
        );
    }
};

window.NovaNumberFormat = NovaNumberFormat;
