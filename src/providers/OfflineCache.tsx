// Liga a cópia offline dos dados à conta que está logada.
"use client";

import { useQueryClient } from "@tanstack/react-query";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { auth } from "@/lib/firebase";
import { restoreCache, saveCache } from "@/lib/offline-cache";

export function OfflineCache() {
    const client = useQueryClient();

    useEffect(() => {
        let stop = () => {};
        let timer: ReturnType<typeof setTimeout> | undefined;
        let current: string | null = null;

        const unsubscribe = onAuthStateChanged(auth, (user) => {
            stop();
            clearTimeout(timer);

            if (current && current !== user?.uid) client.clear();
            current = user?.uid ?? null;

            if (!user) return;

            restoreCache(client, user.uid);
            stop = client.getQueryCache().subscribe(() => {
                clearTimeout(timer);
                timer = setTimeout(() => saveCache(client, user.uid), 1000);
            });
        });

        return () => {
            unsubscribe();
            stop();
            clearTimeout(timer);
        };
    }, [client]);

    return null;
}
