// Fila das lições concluídas sem internet, guardada no aparelho até a API receber.
// Guarda só as respostas: quem corrige e calcula o XP é a API, na hora do envio.
import type { Answer } from "@/components/lessons/types";

const KEY = "codly-pending-lessons";

export interface PendingLesson {
    userId: string;
    courseId: string;
    lessonId: string;
    answers: Answer[];
}

export function listPending(): PendingLesson[] {
    try {
        return JSON.parse(localStorage.getItem(KEY) ?? "[]");
    } catch {
        return [];
    }
}

const same = (a: PendingLesson, b: PendingLesson) =>
    a.userId === b.userId &&
    a.courseId === b.courseId &&
    a.lessonId === b.lessonId;

export function addPending(lesson: PendingLesson) {
    const rest = listPending().filter((item) => !same(item, lesson));

    localStorage.setItem(KEY, JSON.stringify([...rest, lesson]));
}

export function removePending(lesson: PendingLesson) {
    const rest = listPending().filter((item) => !same(item, lesson));

    localStorage.setItem(KEY, JSON.stringify(rest));
}
