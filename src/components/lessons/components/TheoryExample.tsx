// Exemplo de consulta dentro da explicação: mostra o comando e o resultado dele no banco de exemplo.
// O resultado é calculado no aparelho, então é sempre o real.
"use client";

import { useQuery } from "@tanstack/react-query";
import { CodeBlock } from "@/components/lessons/components/CodeBlock";
import { ResultTable } from "@/components/lessons/components/ResultTable";
import { DATASETS } from "@/components/lessons/data/datasets";
import { runQuery } from "@/lib/sql-engine";

interface TheoryExampleProps {
    readonly query: string;
}

export function TheoryExample({ query }: TheoryExampleProps) {
    const { data } = useQuery({
        queryKey: ["sql-expected", "escola", query],
        queryFn: () => runQuery(DATASETS.escola, query),
        staleTime: Number.POSITIVE_INFINITY,
    });

    return (
        <div className="flex flex-col gap-2">
            <CodeBlock>{query}</CodeBlock>
            {data && <ResultTable title="Resultado" result={data} />}
        </div>
    );
}
