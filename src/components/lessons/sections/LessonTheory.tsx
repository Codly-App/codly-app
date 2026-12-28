// Explicação antes dos exercícios, uma página por vez, com botões para avançar, voltar ou pular.
"use client";

import { useState } from "react";
import { ListenButton } from "@/components/lessons/components/ListenButton";
import { TheoryPageView } from "@/components/lessons/components/TheoryPageView";
import { narrationText } from "@/components/lessons/data/narration-text";
import { useNarration } from "@/components/lessons/hooks/useNarration";
import type { TheoryPage } from "@/components/lessons/types";

interface LessonTheoryProps {
    readonly pages: TheoryPage[];
    readonly onFinish: () => void;
}

export function LessonTheory({ pages, onFinish }: LessonTheoryProps) {
    const [index, setIndex] = useState(0);
    const isLast = index === pages.length - 1;
    const narration = useNarration(narrationText(pages[index]));

    function go(next: number) {
        setIndex(next);
        narration.follow(narrationText(pages[next]));
    }

    return (
        <section className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-foreground/70">
                    Explicação {index + 1} de {pages.length}
                </p>
                {narration.supported && (
                    <ListenButton
                        listening={narration.listening}
                        onToggle={narration.toggle}
                    />
                )}
            </div>
            <TheoryPageView page={pages[index]} />
            <div className="flex gap-2">
                {index > 0 && (
                    <button
                        type="button"
                        onClick={() => go(index - 1)}
                        className="flex-1 rounded-2xl bg-surface py-3 font-semibold text-title transition active:scale-95"
                    >
                        Voltar
                    </button>
                )}
                <button
                    type="button"
                    onClick={isLast ? onFinish : () => go(index + 1)}
                    className="flex-2 rounded-2xl bg-primary py-3 font-semibold text-on-primary transition active:scale-95"
                >
                    {isLast ? "Começar exercícios" : "Continuar"}
                </button>
            </div>
            {!isLast && (
                <button
                    type="button"
                    onClick={onFinish}
                    className="text-sm font-medium text-foreground/70"
                >
                    Pular para os exercícios
                </button>
            )}
        </section>
    );
}
