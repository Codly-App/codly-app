// Tela pública de um certificado (?code=): mostra o documento ou avisa que o código não existe.
"use client";

import { useSearchParams } from "next/navigation";
import { useVerifiedCertificate } from "@/components/certificate/hooks/useVerifiedCertificate";
import { CertificateSheet } from "@/components/certificate/sections/CertificateSheet";
import { SubPageLayout } from "@/components/ui/navigation/SubPageLayout";

export function CertificateMain() {
    const code = useSearchParams().get("code") ?? "";
    const { data, isLoading, isError } = useVerifiedCertificate(code);

    return (
        <SubPageLayout title="Certificado" backHref="/">
            {isLoading && (
                <output className="block text-sm text-foreground/70">
                    Conferindo o certificado...
                </output>
            )}
            {(isError || !code) && (
                <p role="alert" className="text-sm text-danger">
                    Não encontramos um certificado com esse código.
                </p>
            )}
            {data && <CertificateSheet certificate={data} />}
        </SubPageLayout>
    );
}
