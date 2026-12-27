// Cartão de um curso: andamento, botão de emitir ou link para ver o certificado.
import Link from "next/link";
import { FiAward } from "react-icons/fi";
import { IssueButton } from "@/components/certificates/components/IssueButton";
import type { CourseCertificate } from "@/components/certificates/types";
import { ProgressBar } from "@/components/ui/display/ProgressBar";

interface CertificateCardProps {
    readonly item: CourseCertificate;
}

export function CertificateCard({ item }: CertificateCardProps) {
    const done = item.lessonsDone >= item.lessonsTotal;

    return (
        <article className="flex flex-col gap-3 rounded-2xl bg-surface p-4">
            <h2 className="flex items-center gap-2 font-semibold text-title">
                <FiAward aria-hidden className="text-primary" />
                {item.courseTitle}
            </h2>
            <ProgressBar
                value={(item.lessonsDone / item.lessonsTotal) * 100}
                label={item.courseTitle}
            />
            {item.certificate && (
                <Link
                    href={`/certificate?code=${item.certificate.code}`}
                    className="rounded-xl bg-primary py-3 text-center font-semibold text-on-primary"
                >
                    Ver certificado
                </Link>
            )}
            {!item.certificate && done && (
                <IssueButton courseId={item.courseId} />
            )}
            {!item.certificate && !done && (
                <p className="text-xs text-foreground/70">
                    {item.lessonsDone} de {item.lessonsTotal} lições. Conclua
                    todas para emitir.
                </p>
            )}
        </article>
    );
}
