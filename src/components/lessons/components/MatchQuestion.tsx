// Exercício de ligar pares: a pessoa liga cada pergunta à sua resposta.
"use client";

import { useState } from "react";
import { MatchItem } from "@/components/lessons/components/MatchItem";
import { useMatchLinks } from "@/components/lessons/hooks/useMatchLinks";
import type {
    BankItem,
    ExerciseProps,
    MatchExercise,
} from "@/components/lessons/types";
import { shuffle } from "@/lib/shuffle";

export function MatchQuestion({
    exercise,
    locked,
    onChange,
}: ExerciseProps<MatchExercise>) {
    const [answers] = useState<BankItem[]>(() =>
        shuffle(
            exercise.pairs.map((pair, position) => ({
                id: String(position),
                label: pair.right,
            })),
        ),
    );
    const { links, active, pickLeft, pickAnswer } = useMatchLinks(
        exercise.pairs.map((pair) => pair.right),
        locked,
        onChange,
    );

    return (
        <div className="flex flex-col gap-3">
            <p className="text-sm text-foreground/70">
                Toque em um item da esquerda e depois na resposta dele.
            </p>
            <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-2">
                    {exercise.pairs.map((pair, index) => (
                        <MatchItem
                            key={pair.left}
                            label={pair.left}
                            badge={index + 1}
                            mono
                            active={active === index}
                            linked={links[index] !== undefined}
                            ok={
                                locked
                                    ? links[index] === String(index)
                                    : undefined
                            }
                            disabled={locked}
                            onClick={() => pickLeft(index)}
                        />
                    ))}
                </div>
                <div className="flex flex-col gap-2">
                    {answers.map(({ id, label }) => {
                        const owner = Object.entries(links).find(
                            ([, right]) => right === id,
                        );

                        return (
                            <MatchItem
                                key={id}
                                label={label}
                                badge={owner ? Number(owner[0]) + 1 : undefined}
                                linked={owner !== undefined}
                                ok={
                                    locked && owner
                                        ? owner[0] === id
                                        : undefined
                                }
                                disabled={locked}
                                onClick={() => pickAnswer(id)}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
