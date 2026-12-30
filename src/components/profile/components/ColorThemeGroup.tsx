// Um grupo de cores (simples ou especiais) dentro do painel de escolha.
import { ColorSwatch } from "@/components/profile/components/ColorSwatch";
import { COLOR_OPTIONS } from "@/components/profile/data/color-options";
import type { ColorTheme } from "@/types/settings";

interface ColorThemeGroupProps {
    readonly title: string;
    readonly group: "simples" | "especial";
    readonly current: ColorTheme;
    readonly onSelect: (value: ColorTheme) => void;
}

export function ColorThemeGroup({
    title,
    group,
    current,
    onSelect,
}: ColorThemeGroupProps) {
    return (
        <div className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold uppercase text-foreground/60">
                {title}
            </h3>
            <div className="grid grid-cols-4 gap-3">
                {COLOR_OPTIONS.filter((option) => option.group === group).map(
                    ({ value, label, swatch }) => (
                        <ColorSwatch
                            key={value}
                            label={label}
                            swatch={swatch}
                            selected={current === value}
                            onSelect={() => onSelect(value)}
                        />
                    ),
                )}
            </div>
        </div>
    );
}
