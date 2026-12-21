// Página de erro do app: quando uma tela quebra, mostra a tela de erro em vez de ficar em branco.
"use client";

import { useEffect } from "react";
import { ErrorMain } from "@/components/status/ErrorMain";
import { reportError } from "@/lib/sentry";

interface ErrorPageProps {
    readonly error: Error & { digest?: string };
    readonly reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
    useEffect(() => reportError(error), [error]);

    return <ErrorMain digest={error.digest} onRetry={reset} />;
}
