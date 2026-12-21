// Roda consultas SQL dentro do próprio aparelho (SQLite em WebAssembly), sem enviar nada a servidor.
// Cada execução cria um banco novo com os dados de exemplo, então nada que a pessoa fizer fica guardado.
import initSqlJs, { type SqlJsStatic } from "sql.js";

export interface QueryResult {
    columns: string[];
    rows: unknown[][];
}

let engine: Promise<SqlJsStatic> | null = null;

function loadEngine() {
    engine ??= initSqlJs({ locateFile: () => "/sql-wasm.wasm" });

    return engine;
}

export async function runQuery(
    setup: string,
    query: string,
): Promise<QueryResult> {
    const SQL = await loadEngine();
    const db = new SQL.Database();

    try {
        db.run(setup);

        const results = db.exec(query);
        const last = results[results.length - 1];

        return last
            ? { columns: last.columns, rows: last.values }
            : { columns: [], rows: [] };
    } finally {
        db.close();
    }
}
