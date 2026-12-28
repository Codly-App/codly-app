// Conversa com o widget da tela inicial, que existe só no app Android.
// Se o app instalado for antigo e não tiver o widget, as chamadas são ignoradas.
import { Capacitor, registerPlugin } from "@capacitor/core";

export interface WidgetData {
    streak: number;
    xp: number;
    level: number;
    freezes: number;
    earned: number;
    target: number;
    course: string;
}

interface CodlyWidgetPlugin {
    update(data: WidgetData): Promise<void>;
    clear(): Promise<void>;
    pin(): Promise<{ requested: boolean }>;
}

const widget = registerPlugin<CodlyWidgetPlugin>("CodlyWidget");

export const hasHomeWidget = () => Capacitor.getPlatform() === "android";

export async function updateHomeWidget(data: WidgetData) {
    if (hasHomeWidget()) await widget.update(data).catch(() => undefined);
}

export async function clearHomeWidget() {
    if (hasHomeWidget()) await widget.clear().catch(() => undefined);
}

export async function pinHomeWidget() {
    if (!hasHomeWidget()) return false;

    return widget
        .pin()
        .then((result) => result.requested)
        .catch(() => false);
}
