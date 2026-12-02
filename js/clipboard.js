
/* NOVA Bank - Clipboard Utility */

const NovaClipboard = {
    async copy(text) {
        try {
            await navigator.clipboard.writeText(String(text));
            NovaNotifications.show("Copied successfully!", "success");
            return true;
        } catch (error) {
            NovaNotifications.show("Unable to copy text.", "error");
            return false;
        }
    }
};

window.NovaClipboard = NovaClipboard;
