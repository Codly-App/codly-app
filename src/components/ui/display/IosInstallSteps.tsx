// Passo a passo para colocar o Codly na tela inicial do iPhone.
import { FiArrowDown, FiPlusSquare, FiShare } from "react-icons/fi";
import { isInsideSocialApp } from "@/lib/ios-install";

export function IosInstallSteps() {
    if (isInsideSocialApp()) {
        return (
            <p className="text-sm">
                Abra o menu (⋯) e toque em "Abrir no navegador". Depois toque em
                Instalar de novo.
            </p>
        );
    }

    return (
        <>
            <ol className="flex flex-col gap-2 text-sm">
                <li className="flex items-center gap-2">
                    <FiShare aria-hidden className="shrink-0 text-primary" />
                    1. Toque em Compartilhar (se não aparecer, toque em ⋯).
                </li>
                <li className="flex items-center gap-2">
                    <FiPlusSquare
                        aria-hidden
                        className="shrink-0 text-primary"
                    />
                    2. Escolha "Adicionar à Tela de Início".
                </li>
                <li className="pl-6">3. Toque em "Adicionar".</li>
            </ol>
            <FiArrowDown aria-hidden className="self-center text-2xl" />
        </>
    );
}
