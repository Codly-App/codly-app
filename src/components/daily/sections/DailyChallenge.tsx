// O desafio de hoje. Errou, tenta de novo (sem ver a resposta). Acertou, registra na API.
"use client";

import { useState } from "react";
import { CHALLENGES } from "@/components/daily/data/challenges";
import { useAttempts } from "@/components/daily/hooks/useAttempts";
import { type Daily, useSolveDaily } from "@/components/daily/hooks/useDaily";
import { ExerciseStep } from "@/components/lessons/sections/ExerciseStep";

interface DailyChallengeProps {
    readonly daily: Daily;
}

export function DailyChallenge({ daily }: DailyChallengeProps) {
    const { attempts, add } = useAttempts(daily.day);
    const [round, setRound] = useState(0);
    const [right, setRight] = useState(false);
    const solve = useSolveDaily();
    const exercise = CHALLENGES[daily.index];

    function send() {
        solve.mutate({ index: daily.index, attempts: Math.max(attempts, 1) });
    }

    return (
        <>
            <p className="text-xs font-medium text-foreground/70">
                Vale {daily.reward} XP. Tentativas: {attempts}.
            </p>
            {solve.isError && (
                <p role="alert" className="text-sm text-danger">
                    Não foi possível registrar. Confira sua internet e toque em
                    continuar de novo.
                </p>
            )}
            <ExerciseStep
                key={round}
                hideAnswer
                exercise={exercise}
                isLast={false}
                onChecked={(correct) => {
                    add();
                    setRight(correct);
                }}
                onContinue={() => (right ? send() : setRound(round + 1))}
            />
        </>
    );
}
