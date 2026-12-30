// Bloco do perfil para escolher a cor do Codly. Abre um seletor com as opções agrupadas.
"use client";

import { useState } from "react";
import { ColorThemeButton } from "@/components/profile/components/ColorThemeButton";
import { ColorThemeModal } from "@/components/profile/components/ColorThemeModal";
import { SettingsGroup } from "@/components/ui/display/SettingsGroup";
import { useSettings } from "@/hooks/useSettings";
import { useUpdateSettings } from "@/hooks/useUpdateSettings";
import type { ColorTheme } from "@/types/settings";

export function ProfileColorTheme() {
    const { data } = useSettings();
    const update = useUpdateSettings();
    const [open, setOpen] = useState(false);

    function select(value: ColorTheme) {
        update.mutate({ preferences: { colorTheme: value } });
        setOpen(false);
    }

    return (
        <SettingsGroup title="Cor do Codly">
            <ColorThemeButton
                value={data.preferences.colorTheme}
                onOpen={() => setOpen(true)}
            />
            {update.isError && (
                <p role="alert" className="px-4 pb-3 text-sm text-danger">
                    Não foi possível salvar a cor.
                </p>
            )}
            {open && (
                <ColorThemeModal
                    current={data.preferences.colorTheme}
                    onSelect={select}
                    onClose={() => setOpen(false)}
                />
            )}
        </SettingsGroup>
    );
}
