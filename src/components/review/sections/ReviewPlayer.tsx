// Passa pelos exercícios errados um a um e conta quantos a pessoa acertou agora.
"use client";

import Link from "next/link";
import { useState } from "react";
import { ExerciseStep } from "@/components/lessons/sections/ExerciseStep";
import type { ReviewItem } from "@/components/review/hooks/useReviewQueue";
import { ProgressBar } from "@/components/ui/display/ProgressBar";
import { resolveMistake } from "@/hooks/useMistakes";

interface ReviewPlayerProps {
    readonly items: ReviewItem[];
}

export function ReviewPlayer({ items }: ReviewPlayerProps) {
    const [queue] = useState(items);
    const [position, setPosition] = useState(0);
    const [hits, setHits] = useState(0);
    const item = queue[position];

    if (!item) {
        return (
            <section className="flex flex-col gap-4 rounded-3xl bg-surface p-6 text-center">
                <h2 className="text-2xl font-extrabold text-title">
                    Revisão concluída!
                </h2>
                <p className="text-foreground/70">
                    Você acertou {hits} de {queue.length}. O que errou continua
                    na lista.
                </p>
                <Link
                    href="/"
                    className="rounded-2xl bg-primary py-3 font-semibold text-on-primary"
                >
                    Voltar ao início
                </Link>
            </section>
        );
    }

    return (
        <>
            <ProgressBar
                value={(position / queue.length) * 100}
                label="Progresso da revisão"
            />
            <ExerciseStep
                key={position}
                exercise={item.exercise}
                isLast={position === queue.length - 1}
                onChecked={(correct) => {
                    if (!correct) return;

                    setHits((current) => current + 1);
                    resolveMistake(item.courseId, item.lessonId, item.index);
                }}
                onContinue={() => setPosition(position + 1)}
            />
        </>
    );
}
