// Faixa que aparece no topo enquanto o aparelho está sem internet.
"use client";

import { FiWifiOff } from "react-icons/fi";
import { useOnline } from "@/hooks/useOnline";

export function OfflineBanner() {
    const online = useOnline();

    if (online) return null;

    return (
        <output className="sticky top-0 z-20 flex items-center justify-center gap-2 bg-selection px-4 pt-[env(safe-area-inset-top)] pb-1 text-xs font-semibold text-title">
            <FiWifiOff aria-hidden />
            Sem internet: mostrando o que já estava salvo
        </output>
    );
}
