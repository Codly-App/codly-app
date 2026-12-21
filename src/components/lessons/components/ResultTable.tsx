// Tabela com a saída de uma consulta (colunas e linhas). Mostra "vazio" quando não voltou nada.
import type { QueryResult } from "@/lib/sql-engine";

interface ResultTableProps {
    readonly title: string;
    readonly result: QueryResult;
}

export function ResultTable({ title, result }: ResultTableProps) {
    return (
        <section className="flex flex-col gap-1">
            <h3 className="text-xs font-semibold text-foreground/70">
                {title}
            </h3>
            <div className="max-h-56 overflow-auto rounded-2xl bg-surface">
                {result.columns.length === 0 ? (
                    <p className="p-3 text-sm text-foreground/70">
                        Nenhuma linha.
                    </p>
                ) : (
                    <table className="w-full text-left font-mono text-xs">
                        <thead>
                            <tr className="text-title">
                                {result.columns.map((column) => (
                                    <th key={column} className="px-3 py-2">
                                        {column}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {result.rows.map((row) => (
                                <tr
                                    key={JSON.stringify(row)}
                                    className="border-t border-foreground/10"
                                >
                                    {[...row.entries()].map(
                                        ([position, cell]) => (
                                            <td
                                                key={position}
                                                className="px-3 py-1.5 text-foreground"
                                            >
                                                {cell === null
                                                    ? "NULL"
                                                    : String(cell)}
                                            </td>
                                        ),
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </section>
    );
}
