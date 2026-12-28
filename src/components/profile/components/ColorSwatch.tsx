// Bolinha de uma cor do tema, marcada quando é a escolhida.
import clsx from "clsx";
import { FiCheck } from "react-icons/fi";

interface ColorSwatchProps {
    readonly label: string;
    readonly swatch: string;
    readonly selected: boolean;
    readonly onSelect: () => void;
}

export function ColorSwatch({
    label,
    swatch,
    selected,
    onSelect,
}: ColorSwatchProps) {
    return (
        <label className="flex cursor-pointer flex-col items-center gap-1 text-xs font-medium text-foreground/70">
            <input
                type="radio"
                name="color-theme"
                checked={selected}
                onChange={onSelect}
                className="peer sr-only"
            />
            <span
                className={clsx(
                    "flex size-11 items-center justify-center rounded-full border-4 text-xl text-on-primary transition peer-focus-visible:ring-2 peer-focus-visible:ring-primary",
                    swatch,
                    selected ? "border-title" : "border-transparent",
                )}
            >
                {selected && <FiCheck aria-hidden />}
            </span>
            {label}
        </label>
    );
}
