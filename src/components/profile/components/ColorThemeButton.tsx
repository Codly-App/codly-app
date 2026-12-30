// Linha de configuração que mostra a cor atual e abre o seletor ao tocar.
import clsx from "clsx";
import { FiChevronRight } from "react-icons/fi";
import { COLOR_OPTIONS } from "@/components/profile/data/color-options";
import type { ColorTheme } from "@/types/settings";

interface ColorThemeButtonProps {
    readonly value: ColorTheme;
    readonly onOpen: () => void;
}

export function ColorThemeButton({ value, onOpen }: ColorThemeButtonProps) {
    const current = COLOR_OPTIONS.find((option) => option.value === value);

    return (
        <button
            type="button"
            onClick={onOpen}
            className="flex items-center gap-3 p-4 text-left"
        >
            <span
                className={clsx(
                    "size-8 shrink-0 rounded-full border-2 border-background",
                    current?.swatch,
                )}
                aria-hidden
            />
            <span className="flex-1 font-medium text-title">
                {current?.label ?? "Cor do Codly"}
            </span>
            <FiChevronRight aria-hidden className="text-foreground/60" />
        </button>
    );
}
