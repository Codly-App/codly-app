// Página de erro do app: quando uma tela quebra, mostra a tela de erro em vez de ficar em branco.
"use client";

import { ErrorMain } from "@/components/status/ErrorMain";

interface ErrorPageProps {
    readonly error: Error & { digest?: string };
    readonly reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
    return <ErrorMain digest={error.digest} onRetry={reset} />;
}
