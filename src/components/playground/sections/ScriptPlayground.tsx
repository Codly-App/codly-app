// Playground de JavaScript ou Python: mostra o que o código imprimiu.
"use client";

import { CodeEditor } from "@/components/lessons/components/CodeEditor";
import { OutputBox } from "@/components/lessons/components/OutputBox";
import { PlayButton } from "@/components/playground/components/PlayButton";
import { SAMPLES } from "@/components/playground/data/samples";
import { usePlayRun } from "@/components/playground/hooks/usePlayRun";
import { useSavedCode } from "@/components/playground/hooks/useSavedCode";
import { runScript, type ScriptLanguage } from "@/lib/script-engine";

interface ScriptPlaygroundProps {
    readonly language: ScriptLanguage;
}

export function ScriptPlayground({ language }: ScriptPlaygroundProps) {
    const [code, setCode] = useSavedCode(language, SAMPLES[language]);
    const { result, error, running, start } = usePlayRun((source) =>
        runScript(language, source),
    );

    return (
        <section className="flex flex-col gap-3">
            <CodeEditor
                id={`play-${language}`}
                label="Seu código"
                value={code}
                readOnly={false}
                onChange={setCode}
            />
            <PlayButton running={running} onRun={() => start(code)} />
            {language === "python" && (
                <p className="text-xs text-foreground/70">
                    Na primeira vez, o Python precisa de internet para carregar.
                </p>
            )}
            {error && (
                <p role="alert" className="text-sm text-danger">
                    {error}
                </p>
            )}
            {result !== null && <OutputBox title="Saída" text={result} />}
        </section>
    );
}
