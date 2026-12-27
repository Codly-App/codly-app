// Guarda no aparelho o que a pessoa escreveu no playground, um texto por linguagem.
import { useState } from "react";

export function useSavedCode(key: string, initial: string) {
    const storageKey = `codly-playground-${key}`;
    const [code, setCode] = useState(
        () => localStorage.getItem(storageKey) ?? initial,
    );

    function change(next: string) {
        setCode(next);
        localStorage.setItem(storageKey, next);
    }

    return [code, change] as const;
}
