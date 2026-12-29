// Monta o relatório de progresso em PDF e compartilha ou baixa, para enviar a pais e professores.
"use client";

import { useRef, useState } from "react";
import { FiFileText } from "react-icons/fi";
import type { HistoryEntry } from "@/components/history/types";
import { ActionButton } from "@/components/ui/buttons/ActionButton";
import { pdfBlob } from "@/lib/certificate-files";
import { drawReport } from "@/lib/report-canvas";
import { shareBlob } from "@/lib/share-image";
import type { UserSummary } from "@/types/summary";

interface DownloadReportButtonProps {
    readonly userName: string;
    readonly summary: UserSummary;
    readonly history: HistoryEntry[];
}

export function DownloadReportButton({
    userName,
    summary,
    history,
}: DownloadReportButtonProps) {
    const canvas = useRef<HTMLCanvasElement>(null);
    const [generating, setGenerating] = useState(false);

    async function download() {
        if (!canvas.current || generating) return;

        setGenerating(true);
        await drawReport(canvas.current, { userName, summary, history });
        await shareBlob(
            pdfBlob(canvas.current),
            `relatorio-codly-${userName}.pdf`,
            `Relatório de progresso de ${userName} no Codly`,
        );
        setGenerating(false);
    }

    return (
        <section className="flex flex-col gap-3">
            <canvas ref={canvas} className="hidden" aria-hidden />
            <h2 className="font-semibold text-title">Relatório de progresso</h2>
            <p className="text-sm text-foreground/70">
                Um PDF com nível, XP, cursos e conquistas, pronto para
                compartilhar com pais ou professores.
            </p>
            <ActionButton
                icon={<FiFileText aria-hidden />}
                label={generating ? "Gerando..." : "Baixar relatório (PDF)"}
                disabled={generating}
                onClick={download}
            />
        </section>
    );
}
