// Tela "Certificados": um cartão por curso que o aluno está fazendo.
"use client";

import { FiAward } from "react-icons/fi";
import { CertificateCard } from "@/components/certificates/components/CertificateCard";
import { useCertificates } from "@/components/certificates/hooks/useCertificates";
import { EmptyState } from "@/components/ui/display/EmptyState";
import { SubPageLayout } from "@/components/ui/navigation/SubPageLayout";

export function CertificatesMain() {
    const { data, isLoading, isError } = useCertificates();

    return (
        <SubPageLayout title="Certificados">
            {isLoading && (
                <output className="block text-sm text-foreground/70">
                    Carregando...
                </output>
            )}
            {isError && (
                <p role="alert" className="text-sm text-danger">
                    Não foi possível carregar seus certificados.
                </p>
            )}
            {data?.length === 0 && (
                <EmptyState
                    icon={<FiAward />}
                    title="Nenhum curso ainda"
                    description="Conclua um curso para emitir seu certificado."
                />
            )}
            {data?.map((item) => (
                <CertificateCard key={item.courseId} item={item} />
            ))}
        </SubPageLayout>
    );
}
