// Bloco do perfil para escolher a cor do Codly. A escolha fica salva na conta.
"use client";

import { ColorSwatch } from "@/components/profile/components/ColorSwatch";
import { COLOR_OPTIONS } from "@/components/profile/data/color-options";
import { SettingsGroup } from "@/components/ui/display/SettingsGroup";
import { useSettings } from "@/hooks/useSettings";
import { useUpdateSettings } from "@/hooks/useUpdateSettings";

export function ProfileColorTheme() {
    const { data } = useSettings();
    const update = useUpdateSettings();

    return (
        <SettingsGroup title="Cor do Codly">
            <div className="flex justify-between gap-2 p-4">
                {COLOR_OPTIONS.map(({ value, label, swatch }) => (
                    <ColorSwatch
                        key={value}
                        label={label}
                        swatch={swatch}
                        selected={data.preferences.colorTheme === value}
                        onSelect={() =>
                            update.mutate({
                                preferences: { colorTheme: value },
                            })
                        }
                    />
                ))}
            </div>
            {update.isError && (
                <p role="alert" className="px-4 pb-3 text-sm text-danger">
                    Não foi possível salvar a cor.
                </p>
            )}
        </SettingsGroup>
    );
}
