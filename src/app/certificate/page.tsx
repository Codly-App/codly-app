// Rota /certificate: confere um certificado pelo código. É pública, para qualquer pessoa.
import { Suspense } from "react";
import { CertificateMain } from "@/components/certificate/CertificateMain";

export default function CertificatePage() {
    return (
        <Suspense>
            <CertificateMain />
        </Suspense>
    );
}
