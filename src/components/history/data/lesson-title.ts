// Descobre o nome de uma lição a partir do curso e do id, usando a trilha do app.
import { TRAILS } from "@/components/trail/data/trails";

export function lessonTitleOf(courseId: string, lessonId: string): string {
    const lessons = TRAILS[courseId]?.units.flatMap((unit) => unit.lessons);

    return lessons?.find((lesson) => lesson.id === lessonId)?.title ?? lessonId;
}
