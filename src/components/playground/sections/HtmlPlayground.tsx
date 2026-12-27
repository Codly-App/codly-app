// Playground de HTML e CSS: a página aparece enquanto a pessoa escreve.
"use client";

import { CodeEditor } from "@/components/lessons/components/CodeEditor";
import { PagePreview } from "@/components/lessons/components/PagePreview";
import { SAMPLES } from "@/components/playground/data/samples";
import { useSavedCode } from "@/components/playground/hooks/useSavedCode";

export function HtmlPlayground() {
    const [code, setCode] = useSavedCode("html", SAMPLES.html);

    return (
        <section className="flex flex-col gap-3">
            <CodeEditor
                id="play-html"
                label="Seu HTML e CSS"
                value={code}
                readOnly={false}
                onChange={setCode}
            />
            <PagePreview title="Sua página" html={code} />
        </section>
    );
}
