// Controla o exercício de escrever consulta: roda a consulta da pessoa e a de referência,
// guarda a saída (ou o erro) e avisa quando a saída bate com a esperada.
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { DATASETS } from "@/components/lessons/data/datasets";
import { sameResult } from "@/components/lessons/data/same-result";
import type { QueryExercise } from "@/components/lessons/types";
import { type QueryResult, runQuery } from "@/lib/sql-engine";

export function useQueryRunner(
    exercise: QueryExercise,
    onRan: (matched: boolean) => void,
) {
    const setup = DATASETS[exercise.dataset] ?? "";
    const [output, setOutput] = useState<QueryResult | null>(null);
    const [error, setError] = useState("");
    const [matched, setMatched] = useState(false);
    const [running, setRunning] = useState(false);
    const expected = useQuery({
        queryKey: ["sql-expected", exercise.dataset, exercise.solution],
        queryFn: () => runQuery(setup, exercise.solution),
        staleTime: Number.POSITIVE_INFINITY,
    });

    async function run(sql: string) {
        if (!expected.data) return;

        setRunning(true);
        setError("");

        try {
            const result = await runQuery(setup, sql);
            const same = sameResult(result, expected.data, exercise.ordered);

            setOutput(result);
            setMatched(same);
            onRan(same);
        } catch (failure) {
            setOutput(null);
            setMatched(false);
            setError(
                failure instanceof Error
                    ? `Erro na consulta: ${failure.message}`
                    : "Erro na consulta.",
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
        ready: Boolean(expected.data),
        run,
    };
}
