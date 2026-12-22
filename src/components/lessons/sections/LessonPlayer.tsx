// Conduz a lição do começo ao fim: introdução, exercícios um a um e resultado.
// Ao terminar, envia para a API os acertos para ela calcular o XP.
"use client";

import { useState } from "react";
import { TheoryDialog } from "@/components/lessons/components/TheoryDialog";
import { ExerciseStep } from "@/components/lessons/sections/ExerciseStep";
import { LessonOpening } from "@/components/lessons/sections/LessonOpening";
import { LessonResult } from "@/components/lessons/sections/LessonResult";
import type { LessonContent } from "@/components/lessons/types";
import { getNextLesson } from "@/components/trail/data/trail-progress";
import type { ProgressLesson } from "@/components/trail/types";
import { ProgressBar } from "@/components/ui/display/ProgressBar";
import { useCompleteLesson } from "@/hooks/useCompleteLesson";
import { useLessonRunner } from "@/hooks/useLessonRunner";
import { useSoundEffects } from "@/hooks/useSoundEffects";
import { apiErrorMessage } from "@/lib/api-error";

interface LessonPlayerProps {
    readonly courseId: string;
    readonly lesson: ProgressLesson;
    readonly content: LessonContent;
    readonly backHref: string;
}

export function LessonPlayer({
    courseId,
    lesson,
    content,
    backHref,
}: LessonPlayerProps) {
    const total = content.exercises.length;
    const runner = useLessonRunner(total);
    const complete = useCompleteLesson();
    const { play } = useSoundEffects();
    const [practice] = useState(lesson.status === "done");

    const { theory } = content;

    const next = complete.data
        ? getNextLesson(courseId, complete.data.lessonsDone)
        : null;

    function save() {
        complete.mutate({
            courseId,
            lessonId: lesson.id,
            hits: runner.hits,
            total,
        });
    }

    function finish() {
        if (!practice) save();

        play("complete");
        runner.finish();
    }

    return (
        <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
                <ProgressBar
                    value={runner.progress}
                    label="Progresso da lição"
                />
                {runner.phase === "exercise" && (
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-foreground/70">
                            Exercício {runner.index + 1} de {total}
                        </p>
                        {theory && <TheoryDialog pages={theory} />}
                    </div>
                )}
            </div>

            {runner.phase === "intro" && (
                <LessonOpening
                    content={content}
                    xp={lesson.xp}
                    onStart={runner.start}
                />
            )}

            {runner.phase === "exercise" && (
                <ExerciseStep
                    key={runner.index}
                    exercise={content.exercises[runner.index]}
                    isLast={runner.isLast}
                    onChecked={runner.check}
                    onContinue={runner.isLast ? finish : runner.next}
                />
            )}

            {runner.phase === "result" && (
                <LessonResult
                    total={total}
                    hits={runner.hits}
                    practice={practice}
                    isPending={complete.isPending}
                    isError={complete.isError}
                    errorMessage={apiErrorMessage(
                        complete.error,
                        "Não foi possível salvar seu progresso.",
                    )}
                    result={complete.data}
                    backHref={backHref}
                    nextHref={
                        next && next.id !== lesson.id
                            ? `/lessons?course=${courseId}&lesson=${next.id}`
                            : undefined
                    }
                    onRetry={save}
                />
            )}
        </div>
    );
}
