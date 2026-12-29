// Guarda no aparelho quais notificações a pessoa já limpou. Cada conta tem a sua lista.
const PREFIX = "codly-dismissed-notifications:";

export function getDismissed(userId: string): string[] {
    try {
        const saved = localStorage.getItem(PREFIX + userId);

        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}

export function saveDismissed(userId: string, ids: string[]) {
    try {
        localStorage.setItem(PREFIX + userId, JSON.stringify(ids));
    } catch {
        // Sem espaço ou sem acesso ao localStorage: a limpeza só não é lembrada.
    }
}

export function clearDismissedNotifications() {
    for (const key of Object.keys(localStorage)) {
        if (key.startsWith(PREFIX)) localStorage.removeItem(key);
    }
}
