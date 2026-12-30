// Painel que abre por cima da tela para escolher a cor do Codly, agrupada em simples e especiais.
"use client";

import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";
import { ColorThemeGroup } from "@/components/profile/components/ColorThemeGroup";
import type { ColorTheme } from "@/types/settings";

interface ColorThemeModalProps {
    readonly current: ColorTheme;
    readonly onSelect: (value: ColorTheme) => void;
    readonly onClose: () => void;
}

export function ColorThemeModal({
    current,
    onSelect,
    onClose,
}: ColorThemeModalProps) {
    const panelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function onKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") onClose();
        }

        function onClickOutside(event: MouseEvent) {
            if (!panelRef.current?.contains(event.target as Node)) onClose();
        }

        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("mousedown", onClickOutside);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("mousedown", onClickOutside);
        };
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-foreground/40 p-0 md:items-center md:p-4">
            <div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-label="Escolher a cor do Codly"
                className="flex max-h-[80vh] w-full flex-col gap-4 rounded-t-3xl bg-background p-5 shadow-lg shadow-primary/20 md:max-w-md md:rounded-3xl"
            >
                <div className="flex items-center justify-between gap-2">
                    <h2 className="font-semibold text-title">Cor do Codly</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Fechar"
                        className="text-xl text-foreground/70"
                    >
                        <FiX aria-hidden />
                    </button>
                </div>

                <div className="flex flex-col gap-4 overflow-y-auto">
                    <ColorThemeGroup
                        title="Simples"
                        group="simples"
                        current={current}
                        onSelect={onSelect}
                    />
                    <ColorThemeGroup
                        title="Especiais"
                        group="especial"
                        current={current}
                        onSelect={onSelect}
                    />
                </div>
            </div>
        </div>
    );
}
