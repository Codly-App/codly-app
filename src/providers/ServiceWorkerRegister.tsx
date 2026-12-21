// Registra o service worker, que ajuda o app a funcionar sem internet.
"use client";

import { Capacitor } from "@capacitor/core";
import { useEffect } from "react";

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
