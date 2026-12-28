// Exercício de HTML e CSS: a pessoa escreve a página, toca em "Rodar" e vê a página dela ao lado
// da esperada, com a lista de regras. Quando todas as regras passam, o exercício fica certo.
"use client";

import { useState } from "react";
import { CodeEditor } from "@/components/lessons/components/CodeEditor";
import { MatchNotice } from "@/components/lessons/components/MatchNotice";
import { PagePreview } from "@/components/lessons/components/PagePreview";
import { RuleList } from "@/components/lessons/components/RuleList";
import { RunButtons } from "@/components/lessons/components/RunButtons";
import { usePageRunner } from "@/components/lessons/hooks/usePageRunner";
import type { ExerciseProps, PageExercise } from "@/components/lessons/types";

export function PageQuestion({
    exercise,
    locked,
    onChange,
}: ExerciseProps<PageExercise>) {
    const [html, setHtml] = useState(exercise.starter);
    const runner = usePageRunner(exercise, (matched) =>
        onChange({ ready: true, correct: matched, answer: matched }),
    );

    return (
        <div className="flex flex-col gap-3">
            <CodeEditor
                id="page-editor"
                label="Escreva o HTML e o CSS e toque em Rodar."
                value={html}
                readOnly={locked}
                onChange={setHtml}
            />
            <RunButtons
                disabled={locked}
                running={runner.running}
                hint={exercise.hint}
                onRun={() => runner.run(html)}
            />
            {runner.shown !== null && (
                <PagePreview title="Sua página" html={runner.shown} />
            )}
            <PagePreview title="Página esperada" html={exercise.solution} />
            {runner.results.length > 0 && (
                <>
                    <RuleList results={runner.results} />
                    <MatchNotice matched={runner.matched} />
                </>
            )}
        </div>
    );
}
