// Controla o passo atual da lição e a contagem de acertos.
import { useState } from "react";
import type { Answer, LessonPhase } from "@/components/lessons/types";

export function useLessonRunner(total: number) {
    const [phase, setPhase] = useState<LessonPhase>("intro");
    const [index, setIndex] = useState(0);
    const [hits, setHits] = useState(0);
    const [checked, setChecked] = useState(false);
    const [wrong, setWrong] = useState<number[]>([]);
    const [answers, setAnswers] = useState<Answer[]>([]);

    let progress = 100;

    if (phase === "intro") progress = 0;
    if (phase === "exercise") {
        progress = ((index + (checked ? 1 : 0)) / total) * 100;
    }

    return {
        phase,
        index,
        hits,
        wrong,
        answers,
        progress,
        isLast: index === total - 1,
        start: () => setPhase("exercise"),
        check: (correct: boolean, answer: Answer = "") => {
            setChecked(true);
            setAnswers((current) => [...current, answer]);

            if (correct) setHits((current) => current + 1);
            else setWrong((current) => [...current, index]);
        },
        next: () => {
            setChecked(false);
            setIndex((current) => current + 1);
        },
        finish: () => setPhase("result"),
    };
}
