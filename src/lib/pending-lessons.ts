// Fila das lições concluídas sem internet, guardada no aparelho até a API receber.
// Guarda só os acertos: quem calcula o XP continua sendo a API, na hora do envio.
const KEY = "codly-pending-lessons";

export interface PendingLesson {
    userId: string;
    courseId: string;
    lessonId: string;
    hits: number;
    total: number;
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
