// Uma página da explicação: título, texto e, se houver, um exemplo de código ou de consulta.
import { CodeBlock } from "@/components/lessons/components/CodeBlock";
import { OutputBox } from "@/components/lessons/components/OutputBox";
import { PagePreview } from "@/components/lessons/components/PagePreview";
import { TheoryExample } from "@/components/lessons/components/TheoryExample";
import type { TheoryPage } from "@/components/lessons/types";

interface TheoryPageViewProps {
    readonly page: TheoryPage;
}

export function TheoryPageView({ page }: TheoryPageViewProps) {
    return (
        <article className="flex flex-col gap-3">
            <h2 className="text-lg font-bold text-title">{page.title}</h2>
            <p className="text-base leading-7 whitespace-pre-line text-foreground">
                {page.text}
            </p>
            {page.code && <CodeBlock>{page.code}</CodeBlock>}
            {page.output && <OutputBox title="Saída" text={page.output} />}
            {page.query && <TheoryExample query={page.query} />}
            {page.html && <PagePreview title="Resultado" html={page.html} />}
        </article>
    );
}
