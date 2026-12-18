"use client";

import { Capacitor } from "@capacitor/core";
import { useEffect } from "react";

/** Registra o service worker (só em produção e no navegador, nunca no app nativo). */
export function ServiceWorkerRegister() {
    useEffect(() => {
        if (
            process.env.NODE_ENV !== "production" ||
            Capacitor.isNativePlatform() ||
            !("serviceWorker" in navigator)
        ) {
            return;
        }

        navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }, []);

    return null;
}
