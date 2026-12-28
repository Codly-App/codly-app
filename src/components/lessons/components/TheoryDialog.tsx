// Janela para reler a explicação da lição durante os exercícios.
"use client";

import { useRef, useState } from "react";
import { FiBookOpen } from "react-icons/fi";
import { ListenButton } from "@/components/lessons/components/ListenButton";
import { TheoryPageView } from "@/components/lessons/components/TheoryPageView";
import { narrationText } from "@/components/lessons/data/narration-text";
import { useNarration } from "@/components/lessons/hooks/useNarration";
import type { TheoryPage } from "@/components/lessons/types";

interface TheoryDialogProps {
    readonly pages: TheoryPage[];
}

export function TheoryDialog({ pages }: TheoryDialogProps) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [open, setOpen] = useState(false);
    const narration = useNarration(pages.map(narrationText).join("\n"));

    function show() {
        setOpen(true);
        dialog.current?.showModal();
    }

    return (
        <>
            <button
                type="button"
                onClick={show}
                className="flex items-center gap-2 text-xs font-semibold text-primary"
            >
                <FiBookOpen aria-hidden />
                Rever explicação
            </button>
            <dialog
                ref={dialog}
                aria-label="Explicação da lição"
                onClose={() => {
                    narration.stop();
                    setOpen(false);
                }}
                className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl bg-background p-5 text-foreground backdrop:bg-foreground/40"
            >
                <div className="flex flex-col gap-6">
                    {narration.supported && (
                        <div className="flex justify-end">
                            <ListenButton
                                listening={narration.listening}
                                onToggle={narration.toggle}
                            />
                        </div>
                    )}
                    {open &&
                        pages.map((page) => (
                            <TheoryPageView key={page.title} page={page} />
                        ))}
                    <button
                        type="button"
                        onClick={() => dialog.current?.close()}
                        className="rounded-2xl bg-primary py-3 font-semibold text-on-primary transition active:scale-95"
                    >
                        Voltar ao exercício
                    </button>
                </div>
            </dialog>
        </>
    );
}
