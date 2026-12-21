// Página inicial do endereço principal: quem não está logado na web vê a apresentação do Codly,
// e quem está logado (ou usa o app do celular) vai direto para a tela inicial do app.
"use client";

import { Capacitor } from "@capacitor/core";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { HomeMain } from "@/components/home/HomeMain";
import { LandingMain } from "@/components/landing/LandingMain";
import { LoadingMain } from "@/components/status/LoadingMain";
import { useAuthStatus } from "@/hooks/useAuthStatus";

export function RootMain() {
    const status = useAuthStatus();

    if (status === "loading") return <LoadingMain />;

    if (status === "out" && !Capacitor.isNativePlatform()) {
        return <LandingMain />;
    }

    return (
        <AuthGuard>
            <HomeMain />
        </AuthGuard>
    );
}
