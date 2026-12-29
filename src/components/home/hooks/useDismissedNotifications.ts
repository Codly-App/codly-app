// Guarda quais notificações do sininho a pessoa já limpou, por conta.
"use client";

import { useState } from "react";
import { getCurrentUser } from "@/lib/auth";
import { getDismissed, saveDismissed } from "@/lib/dismissed-notifications";

export function useDismissedNotifications() {
    const userId = getCurrentUser()?.id ?? "";
    const [dismissed, setDismissed] = useState<string[]>(() =>
        userId ? getDismissed(userId) : [],
    );

    function dismiss(id: string) {
        if (!userId) return;

        const next = [...new Set([...dismissed, id])];
        setDismissed(next);
        saveDismissed(userId, next);
    }

    function dismissAll(ids: string[]) {
        if (!userId) return;

        const next = [...new Set([...dismissed, ...ids])];
        setDismissed(next);
        saveDismissed(userId, next);
    }

    return { dismissed, dismiss, dismissAll };
}
