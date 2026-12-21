// Controla o exercício de escrever código: roda o código da pessoa e o de referência,
// guarda a saída (ou o erro) e avisa quando a saída bate com a esperada.
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { sameOutput } from "@/components/lessons/data/same-output";
import type { ScriptExercise } from "@/components/lessons/types";
import { runScript } from "@/lib/script-engine";

export function useScriptRunner(
    exercise: ScriptExercise,
    onRan: (matched: boolean) => void,
) {
    const [output, setOutput] = useState<string | null>(null);
    const [error, setError] = useState("");
    const [matched, setMatched] = useState(false);
    const [running, setRunning] = useState(false);
    const expected = useQuery({
        queryKey: ["script-expected", exercise.language, exercise.solution],
        queryFn: () => runScript(exercise.language, exercise.solution),
        staleTime: Number.POSITIVE_INFINITY,
        retry: false,
    });

    async function run(code: string) {
        if (expected.data === undefined) return;

        setRunning(true);
        setError("");

        try {
            const result = await runScript(exercise.language, code);
            const same = sameOutput(result, expected.data);

            setOutput(result);
            setMatched(same);
            onRan(same);
        } catch (failure) {
            setOutput(null);
            setMatched(false);
            setError(
                failure instanceof Error
                    ? `Erro no código: ${failure.message}`
                    : "Erro no código.",
            );
            onRan(false);
        } finally {
            setRunning(false);
        }
    }

    return {
        output,
        error,
        matched,
        running,
        expected: expected.data,
        loadError:
            expected.error instanceof Error ? expected.error.message : "",
        ready: expected.data !== undefined,
        run,
    };
}
