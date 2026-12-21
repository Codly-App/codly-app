// Código do trabalhador (Web Worker) que roda o JavaScript da pessoa fora da tela principal.
// Guarda tudo que o console escreve e devolve como texto, para o app comparar com o esperado.
export const JS_WORKER_SOURCE = `
const lines = [];
const show = (value) => {
    if (typeof value === "string") return value;
    if (value === undefined) return "undefined";
    if (typeof value === "function") return "[Function]";
    if (typeof value === "object" && value !== null) {
        try { return JSON.stringify(value); } catch { return String(value); }
    }
    return String(value);
};
for (const name of ["log", "info", "warn", "error"]) {
    console[name] = (...args) => lines.push(args.map(show).join(" "));
}
self.onmessage = async (event) => {
    const { id, code } = event.data;
    try {
        const run = new Function("return (async () => {\\n" + code + "\\n})()");
        await run();
        await new Promise((resolve) => setTimeout(resolve, 80));
        self.postMessage({ id, output: lines.join("\\n") });
    } catch (error) {
        self.postMessage({ id, error: String(error && error.message ? error.message : error) });
    }
};
`;
