// Conta as tentativas do desafio de um dia e guarda no aparelho, para recarregar não zerar.
import { useState } from "react";

export function useAttempts(day: string) {
    const key = `codly-daily-attempts-${day}`;
    const [attempts, setAttempts] = useState(
        () => Number(localStorage.getItem(key)) || 0,
    );

    function add() {
        const next = attempts + 1;

        setAttempts(next);
        localStorage.setItem(key, String(next));
        return next;
    }

    return { attempts, add };
}
