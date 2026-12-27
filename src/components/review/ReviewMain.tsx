// Tela de revisão: os exercícios errados e a revisão do dia, em duas abas.
"use client";

import { useState } from "react";
import { MistakeReview } from "@/components/review/sections/MistakeReview";
import { SpacedReview } from "@/components/review/sections/SpacedReview";
import { SegmentedControl } from "@/components/ui/buttons/SegmentedControl";
import { SubPageLayout } from "@/components/ui/navigation/SubPageLayout";

export function ReviewMain() {
    const [tab, setTab] = useState<"today" | "mistakes">("today");

    return (
        <SubPageLayout title="Revisar" backHref="/">
            <SegmentedControl
                label="Tipo de revisão"
                value={tab}
                onChange={setTab}
                options={[
                    { value: "today", label: "Revisão do dia" },
                    { value: "mistakes", label: "Meus erros" },
                ]}
            />
            {tab === "today" ? <SpacedReview /> : <MistakeReview />}
        </SubPageLayout>
    );
}
