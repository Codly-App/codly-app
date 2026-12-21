// Cartão de uma opção do primeiro acesso, que pode estar marcado ou não.
import clsx from "clsx";

interface OptionCardProps {
    readonly label: string;
    readonly description: string;
    readonly selected: boolean;
    readonly onSelect: () => void;
}

export function OptionCard({
    label,
    description,
    selected,
    onSelect,
}: OptionCardProps) {
    return (
        <button
            type="button"
            onClick={onSelect}
            aria-pressed={selected}
            className={clsx(
                "flex w-full flex-col gap-1 rounded-2xl border-2 p-4 text-left transition active:scale-[0.99]",
                selected
                    ? "border-primary bg-selection"
                    : "border-transparent bg-surface",
            )}
        >
            <span className="font-semibold text-title">{label}</span>
            <span className="text-sm text-foreground/70">{description}</span>
        </button>
    );
}
