// Exercício de escrever código (JavaScript ou Python): a pessoa escreve, toca em "Rodar" e vê a saída
// ao lado da saída esperada. Quando as duas são iguais, o exercício fica certo. Há botão de dica.
"use client";

import { useState } from "react";
import { CodeEditor } from "@/components/lessons/components/CodeEditor";
import { MatchNotice } from "@/components/lessons/components/MatchNotice";
import { OutputBox } from "@/components/lessons/components/OutputBox";
import { RunButtons } from "@/components/lessons/components/RunButtons";
import { useScriptRunner } from "@/components/lessons/hooks/useScriptRunner";
import type { ExerciseProps, ScriptExercise } from "@/components/lessons/types";

export function ScriptQuestion({
    exercise,
    locked,
    onChange,
}: ExerciseProps<ScriptExercise>) {
    const [code, setCode] = useState(exercise.starter);
    const runner = useScriptRunner(exercise, (matched) =>
        onChange({ ready: true, correct: matched, answer: matched }),
    );
    const loading =
        exercise.language === "python" && !runner.ready && !runner.loadError;

    return (
        <div className="flex flex-col gap-3">
            <CodeEditor
                id="script-editor"
                label="Escreva seu código e toque em Rodar."
                value={code}
                readOnly={locked}
                onChange={setCode}
            />
            <RunButtons
                disabled={locked || !runner.ready}
                running={runner.running}
                hint={exercise.hint}
                onRun={() => runner.run(code)}
            />
            {loading && (
                <output className="text-sm text-foreground/70">
                    Preparando o Python (só demora na primeira vez)...
                </output>
            )}
            {(runner.error || runner.loadError) && (
                <p role="alert" className="text-sm text-danger">
                    {runner.error || runner.loadError}
                </p>
            )}
            {runner.output !== null && (
                <OutputBox title="Sua saída" text={runner.output} />
            )}
            {runner.expected !== undefined && (
                <OutputBox title="Saída esperada" text={runner.expected} />
            )}
            {runner.output !== null && <MatchNotice matched={runner.matched} />}
        </div>
    );
}
