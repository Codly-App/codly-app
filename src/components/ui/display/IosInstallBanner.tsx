// Faixa embaixo da tela que oferece instalar o Codly para quem acessa pelo iPhone.
"use client";

import { useState, useSyncExternalStore } from "react";
import { FiX } from "react-icons/fi";
import { IosInstallSteps } from "@/components/ui/display/IosInstallSteps";
import { dismissIosInstall, shouldOfferIosInstall } from "@/lib/ios-install";

const never = () => () => undefined;

export function IosInstallBanner() {
    const offer = useSyncExternalStore(
        never,
        shouldOfferIosInstall,
        () => false,
    );
    const [closed, setClosed] = useState(false);
    const [open, setOpen] = useState(false);

    if (!offer || closed) return null;

    function close() {
        dismissIosInstall();
        setClosed(true);
    }

    return (
        <aside
            aria-label="Instalar o Codly"
            className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] z-50 flex flex-col gap-3 rounded-2xl bg-surface p-4 text-foreground shadow-xl shadow-primary/20 ring-1 ring-primary/30"
        >
            <div className="flex items-center gap-3">
                <p className="flex-1 text-sm font-semibold text-title">
                    Tenha o Codly como app no seu iPhone.
                </p>
                {!open && (
                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-on-primary"
                    >
                        Instalar
                    </button>
                )}
                <button
                    type="button"
                    aria-label="Fechar"
                    onClick={close}
                    className="p-2 text-title"
                >
                    <FiX aria-hidden />
                </button>
            </div>
            {open && <IosInstallSteps />}
        </aside>
    );
}
