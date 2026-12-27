// Tela do playground: escolhe a linguagem e mostra o editor dela.
"use client";

import { useState } from "react";
import {
    LANGUAGES,
    type PlaygroundLanguage,
} from "@/components/playground/data/samples";
import { HtmlPlayground } from "@/components/playground/sections/HtmlPlayground";
import { ScriptPlayground } from "@/components/playground/sections/ScriptPlayground";
import { SqlPlayground } from "@/components/playground/sections/SqlPlayground";
import { SegmentedControl } from "@/components/ui/buttons/SegmentedControl";
import { SubPageLayout } from "@/components/ui/navigation/SubPageLayout";

export function PlaygroundMain() {
    const [language, setLanguage] = useState<PlaygroundLanguage>("sql");

    return (
        <SubPageLayout title="Playground" backHref="/">
            <SegmentedControl
                label="Linguagem"
                value={language}
                onChange={setLanguage}
                options={LANGUAGES}
            />
            {language === "sql" && <SqlPlayground />}
            {(language === "javascript" || language === "python") && (
                <ScriptPlayground key={language} language={language} />
            )}
            {language === "html" && <HtmlPlayground />}
        </SubPageLayout>
    );
}
