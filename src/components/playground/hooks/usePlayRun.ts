// Roda o código do playground e guarda o resultado ou a mensagem de erro.
import { useState } from "react";

export function usePlayRun<T>(run: (code: string) => Promise<T>) {
    const [result, setResult] = useState<T | null>(null);
    const [error, setError] = useState("");
    const [running, setRunning] = useState(false);

    async function start(code: string) {
        setRunning(true);
        setError("");

        try {
            setResult(await run(code));
        } catch (failure) {
            setResult(null);
            setError(failure instanceof Error ? failure.message : "Erro.");
        } finally {
            setRunning(false);
        }
    }

    return { result, error, running, start };
}
