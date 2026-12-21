// Janela (pop-up) com a dica do exercício. Abre ao tocar em "Dica" e fecha no botão ou fora dela.
"use client";

import { useRef } from "react";
import { FiHelpCircle } from "react-icons/fi";

interface HintDialogProps {
    readonly hint: string;
}

export function HintDialog({ hint }: HintDialogProps) {
    const dialog = useRef<HTMLDialogElement>(null);

    return (
        <>
            <button
                type="button"
                onClick={() => dialog.current?.showModal()}
                className="flex items-center gap-2 rounded-2xl bg-surface px-4 py-2 text-sm font-semibold text-title transition active:scale-95"
            >
                <FiHelpCircle aria-hidden />
                Dica
            </button>
            <dialog
                ref={dialog}
                aria-label="Dica"
                onClick={(event) => {
                    if (event.target === dialog.current)
                        dialog.current?.close();
                }}
                onKeyDown={(event) => {
                    if (event.key === "Escape") dialog.current?.close();
                }}
                className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-background p-5 text-foreground backdrop:bg-foreground/40"
            >
                <h3 className="mb-2 flex items-center gap-2 font-bold text-title">
                    <FiHelpCircle aria-hidden />
                    Dica
                </h3>
                <p className="mb-4 text-sm">{hint}</p>
                <button
                    type="button"
                    onClick={() => dialog.current?.close()}
                    className="w-full rounded-2xl bg-primary py-3 font-semibold text-on-primary transition active:scale-95"
                >
                    Entendi
                </button>
            </dialog>
        </>
    );
}
