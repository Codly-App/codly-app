// Botões para baixar o certificado e copiar o link. No app, abre no navegador para baixar.
"use client";

import { Capacitor } from "@capacitor/core";
import { useState } from "react";
import { FiCopy, FiDownload, FiExternalLink } from "react-icons/fi";
import { ActionButton } from "@/components/certificate/components/ActionButton";
import { savePdf, savePng } from "@/lib/certificate-files";
import { certificateLink } from "@/lib/certificate-link";

interface CertificateActionsProps {
    readonly code: string;
    readonly getCanvas: () => HTMLCanvasElement | null;
}

export function CertificateActions({
    code,
    getCanvas,
}: CertificateActionsProps) {
    const [copied, setCopied] = useState(false);
    const link = certificateLink(code);

    function download(save: typeof savePdf) {
        const canvas = getCanvas();

        if (canvas) save(canvas, `certificado-codly-${code}`);
    }

    async function copy() {
        await navigator.clipboard.writeText(link);
        setCopied(true);
    }

    return (
        <div className="flex flex-col gap-2">
            {Capacitor.isNativePlatform() ? (
                <ActionButton
                    primary
                    icon={<FiExternalLink aria-hidden />}
                    label="Abrir no navegador para baixar"
                    onClick={() => window.open(link, "_blank")}
                />
            ) : (
                <>
                    <ActionButton
                        primary
                        icon={<FiDownload aria-hidden />}
                        label="Baixar PDF"
                        onClick={() => download(savePdf)}
                    />
                    <ActionButton
                        icon={<FiDownload aria-hidden />}
                        label="Baixar imagem"
                        onClick={() => download(savePng)}
                    />
                </>
            )}
            <ActionButton
                icon={<FiCopy aria-hidden />}
                label={copied ? "Link copiado" : "Copiar link"}
                onClick={copy}
            />
        </div>
    );
}
