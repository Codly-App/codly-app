// Abertura da lição: o texto inicial e, quando existe, a explicação antes dos exercícios.
"use client";

import { useState } from "react";
import { LessonIntro } from "@/components/lessons/sections/LessonIntro";
import { LessonTheory } from "@/components/lessons/sections/LessonTheory";
import type { LessonContent } from "@/components/lessons/types";

interface LessonOpeningProps {
    readonly content: LessonContent;
    readonly xp: number;
    readonly onStart: () => void;
}

export function LessonOpening({ content, xp, onStart }: LessonOpeningProps) {
    const [reading, setReading] = useState(false);
    const { theory } = content;

    if (theory && reading) {
        return <LessonTheory pages={theory} onFinish={onStart} />;
    }

    return (
        <LessonIntro
            intro={content.intro}
            total={content.exercises.length}
            xp={xp}
            onStart={theory ? () => setReading(true) : onStart}
        />
    );
}
