// Tela que aparece quando algo quebra numa página. Mostra uma mensagem simples,
// o código do erro (para a gente achar o problema) e botões para tentar de novo ou voltar.
"use client";

import Link from "next/link";
import { FiAlertTriangle } from "react-icons/fi";
import { EmptyState } from "@/components/ui/display/EmptyState";

interface ErrorMainProps {
    readonly digest?: string;
    readonly onRetry: () => void;
}

export function ErrorMain({ digest, onRetry }: ErrorMainProps) {
    return (
        <main className="mx-auto flex min-h-dvh w-full max-w-sm items-center px-6">
            <div className="w-full" role="alert">
                <EmptyState
                    icon={<FiAlertTriangle />}
                    title="Algo deu errado"
                    description="Não foi possível mostrar esta página. Tente de novo ou volte ao início."
                >
                    {digest && (
                        <p className="text-xs text-foreground/70">
                            Código do erro: {digest}
                        </p>
                    )}
                    <div className="flex w-full flex-col gap-2">
                        <button
                            type="button"
                            onClick={onRetry}
                            className="rounded-2xl bg-primary py-3 font-semibold text-on-primary transition active:scale-95"
                        >
                            Tentar de novo
                        </button>
                        <Link
                            href="/"
                            className="rounded-2xl bg-background py-3 text-center font-semibold text-title transition active:scale-95"
                        >
                            Ir para o início
                        </Link>
                    </div>
                </EmptyState>
            </div>
        </main>
    );
}
