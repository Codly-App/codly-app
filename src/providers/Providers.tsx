// Junta tudo o que precisa envolver o app, como dados e tema.
"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { type ReactNode, useState } from "react";
import { IosInstallBanner } from "@/components/ui/display/IosInstallBanner";
import { makeQueryClient } from "@/lib/query-client";
import { OfflineCache } from "@/providers/OfflineCache";
import { SentryStart } from "@/providers/SentryStart";
import { ServiceWorkerRegister } from "@/providers/ServiceWorkerRegister";

interface ProvidersProps {
    children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
    const [queryClient] = useState(makeQueryClient);

    return (
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            <QueryClientProvider client={queryClient}>
                <SentryStart />
                <OfflineCache />
                <ServiceWorkerRegister />
                {children}
                <IosInstallBanner />
            </QueryClientProvider>
        </ThemeProvider>
    );
}
