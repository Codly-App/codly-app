import type { TrailUnit } from "@/components/trail/types";

const LESSON_XP = 10;
const CHALLENGE_XP = 25;

/** Monta uma unidade da trilha: 3 lições e 1 desafio, com os ids `${id}-1`, `${id}-2`, `${id}-3` e `${id}-desafio`. */
export function unit(
    id: string,
    title: string,
    description: string,
    lessons: [string, string, string],
    challenge: string,
): TrailUnit {
    return {
        id,
        title,
        description,
        lessons: [
            ...lessons.map((lessonTitle, index) => ({
                id: `${id}-${index + 1}`,
                title: lessonTitle,
                kind: "lesson" as const,
                xp: LESSON_XP,
            })),
            {
                id: `${id}-desafio`,
                title: challenge,
                kind: "challenge" as const,
                xp: CHALLENGE_XP,
            },
        ],
    };
}
