// Cor do tema escolhida pela pessoa: aplica na tela, no ícone da aba e no ícone do app Android.
import { Capacitor, registerPlugin } from "@capacitor/core";
import type { ColorTheme } from "@/types/settings";

const AppIcon = registerPlugin<{
    setColor(options: { color: ColorTheme }): Promise<void>;
}>("AppIcon");

export function applyAccent(color: ColorTheme) {
    document.documentElement.dataset.color = color;
    localStorage.setItem("codly-color", color);

    const icon =
        color === "purple"
            ? "/icons/icon-192.png"
            : `/icons/icon-192-${color}.png`;

    for (const link of document.querySelectorAll<HTMLLinkElement>(
        'link[rel="icon"]',
    )) {
        link.href = icon;
    }

    if (Capacitor.getPlatform() === "android") {
        AppIcon.setColor({ color }).catch(() => undefined);
    }
}
