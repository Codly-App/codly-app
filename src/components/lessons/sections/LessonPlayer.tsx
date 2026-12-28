// Conduz a lição do começo ao fim: introdução, exercícios um a um e resultado.
// Ao terminar, envia para a API as respostas para ela corrigir e calcular o XP.
"use client";

import { useState } from "react";
import { QueuedNotice } from "@/components/lessons/components/QueuedNotice";
import { useLessonSave } from "@/components/lessons/hooks/useLessonSave";
import { ExerciseStep } from "@/components/lessons/sections/ExerciseStep";
import { LessonOpening } from "@/components/lessons/sections/LessonOpening";
import { LessonProgress } from "@/components/lessons/sections/LessonProgress";
import { LessonResult } from "@/components/lessons/sections/LessonResult";
import type { LessonContent } from "@/components/lessons/types";
import { getNextLesson } from "@/components/trail/data/trail-progress";
import type { ProgressLesson } from "@/components/trail/types";
import { useLessonRunner } from "@/hooks/useLessonRunner";
import { reportMistakes } from "@/hooks/useMistakes";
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
    const { complete, queued, save: send } = useLessonSave();
    const { play } = useSoundEffects();
    const [practice] = useState(lesson.status === "done");

    const next = complete.data
        ? getNextLesson(courseId, complete.data.lessonsDone)
        : null;

    function save() {
        send({
            courseId,
            lessonId: lesson.id,
            answers: runner.answers,
        });
    }

    function finish() {
        if (!practice) save();
        reportMistakes(courseId, lesson.id, runner.wrong);

        play("complete");
        runner.finish();
    }

    return (
        <div className="flex flex-col gap-5">
            <LessonProgress
                value={runner.progress}
                step={
                    runner.phase === "exercise"
                        ? `Exercício ${runner.index + 1} de ${total}`
                        : undefined
                }
                theory={content.theory}
            />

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

            {queued && <QueuedNotice />}

            {runner.phase === "result" && (
                <LessonResult
                    total={total}
                    hits={runner.hits}
                    practice={practice}
                    isPending={complete.isPending}
                    isError={complete.isError && !queued}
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
