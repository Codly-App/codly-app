// Roda o código da pessoa (JavaScript ou Python) num Web Worker e devolve o que foi impresso.
// Se passar do tempo (por exemplo, um laço infinito), o trabalhador é encerrado e a pessoa recebe um aviso.
import { JS_WORKER_SOURCE } from "@/lib/js-worker-source";
import { PYTHON_WORKER_SOURCE } from "@/lib/python-worker-source";

export type ScriptLanguage = "javascript" | "python";

interface Reply {
    id: number;
    output?: string;
    error?: string;
}

const LIMITS_MS: Record<ScriptLanguage, number> = {
    javascript: 4000,
    python: 30000,
};

const SOURCES: Record<ScriptLanguage, string> = {
    javascript: JS_WORKER_SOURCE,
    python: PYTHON_WORKER_SOURCE,
};

const python: { worker: Worker | null; queue: Promise<unknown> } = {
    worker: null,
    queue: Promise.resolve(),
};
let lastId = 0;

function startWorker(language: ScriptLanguage) {
    const url = URL.createObjectURL(
        new Blob([SOURCES[language]], { type: "text/javascript" }),
    );
    const worker = new Worker(url);

    URL.revokeObjectURL(url);

    return worker;
}

function execute(
    language: ScriptLanguage,
    worker: Worker,
    code: string,
): Promise<string> {
    const id = ++lastId;

    return new Promise((resolve, reject) => {
        function finish(action: () => void) {
            clearTimeout(timer);
            worker.removeEventListener("message", onMessage);
            if (language === "javascript") worker.terminate();
            action();
        }

        function onMessage(event: MessageEvent<Reply>) {
            if (event.data.id !== id) return;

            finish(() =>
                event.data.error === undefined
                    ? resolve(event.data.output ?? "")
                    : reject(new Error(event.data.error)),
            );
        }

        const timer = setTimeout(() => {
            worker.terminate();
            if (python.worker === worker) python.worker = null;
            finish(() =>
                reject(
                    new Error(
                        "O código demorou demais. Confira se não há um laço sem fim.",
                    ),
                ),
            );
        }, LIMITS_MS[language]);

        worker.addEventListener("message", onMessage);
        worker.addEventListener("error", () => {
            if (python.worker === worker) python.worker = null;
            finish(() =>
                reject(
                    new Error(
                        "Não foi possível rodar o código agora. Verifique sua internet.",
                    ),
                ),
            );
        });
        worker.postMessage({ id, code });
    });
}

export function runScript(
    language: ScriptLanguage,
    code: string,
): Promise<string> {
    if (language === "javascript") {
        return execute(language, startWorker(language), code);
    }

    const next = python.queue.then(
        () => execute(language, python.worker ?? startPython(), code),
        () => execute(language, python.worker ?? startPython(), code),
    );

    python.queue = next.catch(() => undefined);

    return next;
}

function startPython() {
    python.worker = startWorker("python");

    return python.worker;
}
