// Aviso e botão de emitir o certificado de um curso concluído.
"use client";

import { useIssueCertificate } from "@/components/certificates/hooks/useCertificates";
import { apiErrorMessage } from "@/lib/api-error";

interface IssueButtonProps {
    readonly courseId: string;
}

export function IssueButton({ courseId }: IssueButtonProps) {
    const issue = useIssueCertificate();

    return (
        <>
            <p className="text-xs text-foreground/70">
                O nome do seu perfil sai no certificado e não muda depois. Quem
                tiver o link vê nome, curso e data.
            </p>
            <button
                type="button"
                disabled={issue.isPending}
                onClick={() => issue.mutate(courseId)}
                className="rounded-xl bg-primary py-3 font-semibold text-on-primary disabled:opacity-60"
            >
                {issue.isPending ? "Emitindo..." : "Emitir certificado"}
            </button>
            {issue.isError && (
                <p role="alert" className="text-sm text-danger">
                    {apiErrorMessage(issue.error, "Não foi possível emitir.")}
                </p>
            )}
        </>
    );
}
