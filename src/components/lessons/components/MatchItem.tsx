// Um item da coluna do exercício de ligar pares, com o destaque de ligado, certo ou errado.
import clsx from "clsx";

interface MatchItemProps {
    readonly label: string;
    readonly badge?: number;
    readonly mono?: boolean;
    readonly active?: boolean;
    readonly linked?: boolean;
    readonly ok?: boolean;
    readonly disabled: boolean;
    readonly onClick: () => void;
}

function stateClass({ active, linked, ok }: Partial<MatchItemProps>) {
    if (ok !== undefined) {
        return ok
            ? "border-success bg-success/10"
            : "border-danger bg-danger/10";
    }
    if (active) return "border-primary bg-selection";

    return linked
        ? "border-primary/40 bg-selection"
        : "border-transparent bg-surface";
}

export function MatchItem({
    label,
    badge,
    mono = false,
    active,
    linked,
    ok,
    disabled,
    onClick,
}: MatchItemProps) {
    return (
        <button
            type="button"
            disabled={disabled}
            onClick={onClick}
            className={clsx(
                "flex min-h-14 items-center gap-2 rounded-xl border-2 px-3 py-2 text-left text-sm font-semibold text-title transition active:scale-95",
                mono && "font-mono",
                stateClass({ active, linked, ok }),
            )}
        >
            {badge !== undefined && (
                <span
                    aria-hidden
                    className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-xs text-on-primary"
                >
                    {badge}
                </span>
            )}
            {label}
        </button>
    );
}
