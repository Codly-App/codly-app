// Playground de SQL: consultas livres no banco de exemplo da escola.
"use client";

import { CodeEditor } from "@/components/lessons/components/CodeEditor";
import { ResultTable } from "@/components/lessons/components/ResultTable";
import { DATASETS } from "@/components/lessons/data/datasets";
import { PlayButton } from "@/components/playground/components/PlayButton";
import { SAMPLES, SQL_TABLES } from "@/components/playground/data/samples";
import { usePlayRun } from "@/components/playground/hooks/usePlayRun";
import { useSavedCode } from "@/components/playground/hooks/useSavedCode";
import { runQuery } from "@/lib/sql-engine";

export function SqlPlayground() {
    const [code, setCode] = useSavedCode("sql", SAMPLES.sql);
    const { result, error, running, start } = usePlayRun((sql) =>
        runQuery(DATASETS.escola, sql),
    );

    return (
        <section className="flex flex-col gap-3">
            <p className="text-xs text-foreground/70">{SQL_TABLES}</p>
            <CodeEditor
                id="play-sql"
                label="Sua consulta"
                value={code}
                readOnly={false}
                onChange={setCode}
            />
            <PlayButton running={running} onRun={() => start(code)} />
            {error && (
                <p role="alert" className="text-sm text-danger">
                    {error}
                </p>
            )}
            {result && <ResultTable title="Resultado" result={result} />}
        </section>
    );
}
