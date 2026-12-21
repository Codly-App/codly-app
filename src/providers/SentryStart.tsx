// Componente invisível que liga o monitoramento de erros assim que o app abre.
"use client";

import { useEffect } from "react";
import { startSentry } from "@/lib/sentry";

export function SentryStart() {
    useEffect(() => startSentry(), []);

    return null;
}
