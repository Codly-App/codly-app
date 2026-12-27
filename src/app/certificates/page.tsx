// Rota /certificates: certificados do aluno, só para quem está logado.
import { AuthGuard } from "@/components/auth/AuthGuard";
import { CertificatesMain } from "@/components/certificates/CertificatesMain";

export default function CertificatesPage() {
    return (
        <AuthGuard>
            <CertificatesMain />
        </AuthGuard>
    );
}
