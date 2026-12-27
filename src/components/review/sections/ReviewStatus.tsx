// Mostra carregando, erro ou lista vazia. Com itens, mostra o conteúdo.
import type { ReactNode } from "react";
import { EmptyState } from "@/components/ui/display/EmptyState";

interface ReviewStatusProps {
    readonly loading: boolean;
    readonly failed: boolean;
    readonly empty: boolean;
    readonly icon: ReactNode;
    readonly emptyText: string;
    readonly children: ReactNode;
}

export function ReviewStatus(props: ReviewStatusProps) {
    if (props.loading) {
        return (
            <output className="block text-sm text-foreground/70">
                Carregando sua revisão...
            </output>
        );
    }

    if (props.failed) {
        return (
            <p role="alert" className="text-sm text-danger">
                Não foi possível carregar a revisão.
            </p>
        );
    }

    if (props.empty) {
        return (
            <EmptyState
                icon={props.icon}
                title="Tudo em dia"
                description={props.emptyText}
            />
        );
    }

    return props.children;
}
