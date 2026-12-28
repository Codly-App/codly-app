// Liga a cópia offline dos dados à conta que está logada.
"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { watchAuth } from "@/lib/auth";
import { restoreCache, saveCache } from "@/lib/offline-cache";

export function OfflineCache() {
    const client = useQueryClient();

    useEffect(() => {
        let stop = () => {};
        let timer: ReturnType<typeof setTimeout> | undefined;
        let current: string | null = null;

        const unsubscribe = watchAuth((user) => {
            if ((user?.id ?? null) === current) return;

            stop();
            clearTimeout(timer);

            if (current) client.clear();
            current = user?.id ?? null;

            if (!user) return;

            restoreCache(client, user.id);
            stop = client.getQueryCache().subscribe(() => {
                clearTimeout(timer);
                timer = setTimeout(() => saveCache(client, user.id), 1000);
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
