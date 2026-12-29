// Botão redondo só com um ícone, usado para ações rápidas.
import type { ReactNode } from "react";

interface IconButtonProps {
    icon: ReactNode;
    label: string;
    onClick?: () => void;
    badge?: boolean;
}

export function IconButton({ icon, label, onClick, badge }: IconButtonProps) {
    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={onClick}
            className="relative flex size-11 items-center justify-center rounded-full bg-surface text-xl text-title transition active:scale-95"
        >
            {icon}
            {badge && (
                <span
                    aria-hidden
                    className="absolute right-2 top-2 size-2 rounded-full bg-danger"
                />
            )}
        </button>
    );
}
