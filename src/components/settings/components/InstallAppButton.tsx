// Botão que instala o app no aparelho; só aparece quando a instalação é possível.
"use client";

import { FiDownload } from "react-icons/fi";
import { useInstallPrompt } from "@/hooks/useInstallPrompt";

export function InstallAppButton() {
    const { canInstall, install } = useInstallPrompt();

    if (!canInstall) return null;

    return (
        <button
            type="button"
            onClick={install}
            className="flex items-center gap-3 p-4 font-medium text-title"
        >
            <FiDownload aria-hidden className="text-xl text-primary" />
            Instalar o app no aparelho
        </button>
    );
}
