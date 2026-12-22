// Guarda no aparelho os dados já carregados da API, para o app abrir com eles sem internet.
// Cada conta tem a sua cópia, que é apagada ao sair.
import { dehydrate, hydrate, type QueryClient } from "@tanstack/react-query";

const PREFIX = "codly-cache:";
const SKIP = ["user-search", "sql-expected", "script-expected"];

export function restoreCache(client: QueryClient, userId: string) {
    try {
        const saved = localStorage.getItem(PREFIX + userId);

        if (saved) hydrate(client, JSON.parse(saved));
    } catch {
        localStorage.removeItem(PREFIX + userId);
    }
}

export function saveCache(client: QueryClient, userId: string) {
    const data = dehydrate(client, {
        shouldDehydrateQuery: (query) =>
            query.state.data !== undefined &&
            !SKIP.includes(String(query.queryKey[0])),
    });

    try {
        localStorage.setItem(PREFIX + userId, JSON.stringify(data));
    } catch {
        localStorage.removeItem(PREFIX + userId);
    }
}

export function clearSavedCache() {
    for (const key of Object.keys(localStorage)) {
        if (key.startsWith(PREFIX)) localStorage.removeItem(key);
    }
}
