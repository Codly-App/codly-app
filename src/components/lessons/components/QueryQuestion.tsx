// Exercício de escrever a consulta: a pessoa digita o SQL, toca em "Rodar" e vê a saída
// ao lado do resultado esperado. Quando os valores batem, o exercício fica certo. Há um botão de dica.
"use client";

import { useState } from "react";
import { CodeEditor } from "@/components/lessons/components/CodeEditor";
import { MatchNotice } from "@/components/lessons/components/MatchNotice";
import { ResultTable } from "@/components/lessons/components/ResultTable";
import { RunButtons } from "@/components/lessons/components/RunButtons";
import { useQueryRunner } from "@/components/lessons/hooks/useQueryRunner";
import type { ExerciseProps, QueryExercise } from "@/components/lessons/types";

export function QueryQuestion({
    exercise,
    locked,
    onChange,
}: ExerciseProps<QueryExercise>) {
    const [sql, setSql] = useState(exercise.starter);
    const runner = useQueryRunner(exercise, (matched) =>
        onChange({ ready: true, correct: matched, answer: matched }),
    );

    return (
        <div className="flex flex-col gap-3">
            <CodeEditor
                id="query-editor"
                label="Escreva sua consulta e toque em Rodar."
                value={sql}
                readOnly={locked}
                onChange={setSql}
            />
            <RunButtons
                disabled={locked || !runner.ready}
                running={runner.running}
                hint={exercise.hint}
                onRun={() => runner.run(sql)}
            />
            {runner.error && (
                <p role="alert" className="text-sm text-danger">
                    {runner.error}
                </p>
            )}
            {runner.output && (
                <ResultTable title="Sua saída" result={runner.output} />
            )}
            {runner.expected && (
                <ResultTable
                    title="Resultado esperado"
                    result={runner.expected}
                />
            )}
            {runner.output && <MatchNotice matched={runner.matched} />}
        </div>
    );
}
