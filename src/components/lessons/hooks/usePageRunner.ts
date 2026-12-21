// Controla o exercício de HTML/CSS: confere a página da pessoa contra a solução, regra por regra,
// e avisa quando todas as regras passam.
import { useState } from "react";
import type { PageExercise } from "@/components/lessons/types";
import { checkPage, type PageRuleResult } from "@/lib/page-engine";

export function usePageRunner(
    exercise: PageExercise,
    onRan: (matched: boolean) => void,
) {
    const [shown, setShown] = useState<string | null>(null);
    const [results, setResults] = useState<PageRuleResult[]>([]);
    const [running, setRunning] = useState(false);

    async function run(html: string) {
        setRunning(true);

        try {
            const found = await checkPage(
                html,
                exercise.solution,
                exercise.checks,
            );

            setShown(html);
            setResults(found);
            onRan(found.every((item) => item.ok));
        } finally {
            setRunning(false);
        }
    }

    return {
        shown,
        results,
        running,
        matched: results.length > 0 && results.every((item) => item.ok),
        run,
    };
}
