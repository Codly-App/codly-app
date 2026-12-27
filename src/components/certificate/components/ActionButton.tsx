// Botão de ação do certificado, com ícone.
import clsx from "clsx";
import type { ReactNode } from "react";

interface ActionButtonProps {
    readonly icon: ReactNode;
    readonly label: string;
    readonly primary?: boolean;
    readonly onClick: () => void;
}

export function ActionButton({
    icon,
    label,
    primary,
    onClick,
}: ActionButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={clsx(
                "flex items-center justify-center gap-2 rounded-2xl py-3 font-semibold transition active:scale-95",
                primary
                    ? "bg-primary text-on-primary"
                    : "bg-surface text-title",
            )}
        >
            {icon}
            {label}
        </button>
    );
}
