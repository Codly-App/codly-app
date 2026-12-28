// Aplica a cor do tema salva na conta assim que as configurações chegam.
import { useEffect } from "react";
import { useSettings } from "@/hooks/useSettings";
import { applyAccent } from "@/lib/accent";

export function useAccentSync() {
    const { data, dataUpdatedAt } = useSettings();
    const color = data.preferences.colorTheme;

    useEffect(() => {
        if (dataUpdatedAt > 0) applyAccent(color);
    }, [color, dataUpdatedAt]);
}
