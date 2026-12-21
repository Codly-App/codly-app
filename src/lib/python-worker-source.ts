// Código do trabalhador (Web Worker) que roda o Python da pessoa com o Pyodide, fora da tela principal.
// O Pyodide é baixado do CDN oficial na primeira vez e guarda tudo que o print escreve.
export const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.29.3/full/";

export const PYTHON_WORKER_SOURCE = `
importScripts("${PYODIDE_URL}pyodide.js");
const ready = loadPyodide({ indexURL: "${PYODIDE_URL}" });
self.onmessage = async (event) => {
    const { id, code } = event.data;
    try {
        const pyodide = await ready;
        const lines = [];
        pyodide.setStdout({ batched: (text) => lines.push(text) });
        pyodide.setStderr({ batched: (text) => lines.push(text) });
        const scope = pyodide.globals.get("dict")();
        try {
            await pyodide.runPythonAsync(code, { globals: scope });
        } finally {
            pyodide.runPython("import sys\\nsys.stdout.flush()\\nsys.stderr.flush()");
            scope.destroy();
        }
        self.postMessage({ id, output: lines.join("\\n") });
    } catch (error) {
        const text = String(error && error.message ? error.message : error);
        self.postMessage({ id, error: text.trim().split("\\n").slice(-1)[0] });
    }
};
`;
