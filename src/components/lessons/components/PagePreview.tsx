// Pré-visualização de uma página HTML/CSS num quadro protegido (sem JavaScript e sem acesso ao app).
import { pageDocument } from "@/lib/page-engine";

interface PagePreviewProps {
    readonly title: string;
    readonly html: string;
}

export function PagePreview({ title, html }: PagePreviewProps) {
    return (
        <section className="flex flex-col gap-1">
            <h3 className="text-xs font-semibold text-foreground/70">
                {title}
            </h3>
            <iframe
                title={title}
                sandbox=""
                srcDoc={pageDocument(html)}
                className="h-48 w-full rounded-2xl"
            />
        </section>
    );
}
