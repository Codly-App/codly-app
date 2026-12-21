// Liga o monitoramento de erros (Sentry) no app quando existe o endereço público (DSN) configurado.
// Sem ele não faz nada. Não envia dados pessoais: só o erro e a página onde aconteceu.
import * as Sentry from "@sentry/browser";

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
let started = false;

export function startSentry() {
    if (!dsn || started) return;

    started = true;
    Sentry.init({
        dsn,
        environment: process.env.NODE_ENV,
        tracesSampleRate: 0,
    });
}

export function reportError(error: unknown) {
    if (dsn) Sentry.captureException(error);
}
