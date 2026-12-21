// Compara duas saídas de consulta: mesmas colunas (quantidade) e mesmos valores.
// Se a ordem não importa no exercício, as linhas são comparadas sem olhar a ordem.
import type { QueryResult } from "@/lib/sql-engine";

function lines(result: QueryResult, ordered: boolean) {
    const rows = result.rows.map((row) => JSON.stringify(row));

    return ordered ? rows : rows.sort();
}

export function sameResult(
    actual: QueryResult,
    expected: QueryResult,
    ordered: boolean,
) {
    if (actual.columns.length !== expected.columns.length) return false;

    return (
        JSON.stringify(lines(actual, ordered)) ===
        JSON.stringify(lines(expected, ordered))
    );
}
