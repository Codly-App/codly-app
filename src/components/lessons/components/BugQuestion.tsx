// Exercício de caça ao bug: a pessoa toca na linha do código que tem o erro.
"use client";

import clsx from "clsx";
import { useState } from "react";
import type { BugExercise, ExerciseProps } from "@/components/lessons/types";

export function BugQuestion({
    exercise,
    locked,
    onChange,
}: ExerciseProps<BugExercise>) {
    const [selected, setSelected] = useState<number | null>(null);

    function pick(index: number) {
        if (locked) return;

        setSelected(index);
        const correct = index === exercise.bugIndex;

        onChange({ ready: true, correct, answer: index });
    }

    function lineClass(index: number) {
        if (locked && index === exercise.bugIndex) {
            return "border-success bg-success/10";
        }
        if (locked && index === selected) return "border-danger bg-danger/10";

        return index === selected
            ? "border-primary bg-selection"
            : "border-transparent bg-background";
    }

    return (
        <div className="flex flex-col gap-3">
            <p className="text-sm text-foreground/70">
                Toque na linha que tem o erro.
            </p>
            <ol className="flex flex-col gap-1 rounded-2xl bg-surface p-2">
                {exercise.lines.map((line, index) => (
                    <li key={`${index}-${line}`}>
                        <button
                            type="button"
                            disabled={locked}
                            aria-pressed={index === selected}
                            onClick={() => pick(index)}
                            className={clsx(
                                "flex w-full items-center gap-3 rounded-xl border-2 px-3 py-2 text-left font-mono text-sm transition active:scale-[0.99]",
                                lineClass(index),
                            )}
                        >
                            <span
                                aria-hidden
                                className="w-4 shrink-0 text-right text-foreground/40"
                            >
                                {index + 1}
                            </span>
                            <span className="whitespace-pre-wrap text-foreground">
                                {line}
                            </span>
                        </button>
                    </li>
                ))}
            </ol>
        </div>
    );
}
