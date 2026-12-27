// Tela "Revisar erros": refaz só os exercícios que a pessoa errou nas lições.
"use client";

import { FiCheckCircle } from "react-icons/fi";
import { useReviewQueue } from "@/components/review/hooks/useReviewQueue";
import { ReviewPlayer } from "@/components/review/sections/ReviewPlayer";
import { EmptyState } from "@/components/ui/display/EmptyState";
import { SubPageLayout } from "@/components/ui/navigation/SubPageLayout";

export function ReviewMain() {
    const { items, loading, failed } = useReviewQueue();

    return (
        <SubPageLayout title="Revisar erros" backHref="/">
            {loading && (
                <output className="block text-sm text-foreground/70">
                    Carregando seus erros...
                </output>
            )}
            {failed && (
                <p role="alert" className="text-sm text-danger">
                    Não foi possível carregar a revisão.
                </p>
            )}
            {!loading && !failed && items.length === 0 && (
                <EmptyState
                    icon={<FiCheckCircle />}
                    title="Nada para revisar"
                    description="Quando você errar um exercício numa lição, ele aparece aqui."
                />
            )}
            {!loading && items.length > 0 && <ReviewPlayer items={items} />}
        </SubPageLayout>
    );
}
