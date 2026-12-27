// Mostra o certificado desenhado e os botões de baixar e compartilhar.
"use client";

import { useEffect, useRef } from "react";
import { CertificateActions } from "@/components/certificate/sections/CertificateActions";
import type { Certificate } from "@/components/certificates/types";
import { drawCertificate } from "@/lib/certificate-canvas";

interface CertificateSheetProps {
    readonly certificate: Certificate;
}

export function CertificateSheet({ certificate }: CertificateSheetProps) {
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (canvas.current) {
            drawCertificate(canvas.current, certificate).catch(() => undefined);
        }
    }, [certificate]);

    return (
        <>
            <canvas
                ref={canvas}
                role="img"
                aria-label={`Certificado de ${certificate.userName} no curso ${certificate.courseTitle}`}
                className="h-auto w-full rounded-xl shadow-lg shadow-primary/20"
            />
            <output className="block text-center text-sm font-semibold text-success">
                Certificado válido, emitido pelo Codly.
            </output>
            <CertificateActions
                code={certificate.code}
                getCanvas={() => canvas.current}
            />
        </>
    );
}
