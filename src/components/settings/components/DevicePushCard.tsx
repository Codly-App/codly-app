// Ativa as notificações neste navegador ou no app instalado pelo navegador.
"use client";

import { useState } from "react";
import { registerPush } from "@/lib/push";
import { askWebPushPermission, webPushStatus } from "@/lib/web-push";

const TEXTS = {
    unsupported:
        "Para receber notificações no iPhone, adicione o Codly à Tela de Início e abra por lá.",
    default: "Receba o lembrete de estudo e os avisos neste aparelho.",
    granted: "Este aparelho está pronto para receber notificações.",
    denied: "As notificações estão bloqueadas. Libere nas configurações do navegador.",
};

export function DevicePushCard() {
    const [status, setStatus] = useState(webPushStatus);

    if (status === "hidden") return null;

    async function enable() {
        if (await askWebPushPermission()) await registerPush();

        setStatus(webPushStatus());
    }

    return (
        <div className="flex flex-col gap-2 p-4">
            <p className="text-sm text-foreground/70">{TEXTS[status]}</p>
            {status === "default" && (
                <button
                    type="button"
                    onClick={() => enable().catch(() => undefined)}
                    className="rounded-xl bg-primary py-3 font-semibold text-on-primary transition active:scale-95"
                >
                    Ativar neste aparelho
                </button>
            )}
        </div>
    );
}
