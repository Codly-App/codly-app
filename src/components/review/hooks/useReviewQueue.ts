// Monta a fila de revisão: busca as lições com erro e separa só os exercícios errados.
import { useQueries } from "@tanstack/react-query";
import type { Exercise } from "@/components/lessons/types";
import { lessonContentQuery } from "@/hooks/useLessonContent";
import { type Mistake, useMistakes } from "@/hooks/useMistakes";

const MAX_LESSONS = 5;

export interface ReviewItem {
    courseId: string;
    lessonId: string;
    index: number;
    exercise: Exercise;
}

export function useReviewQueue() {
    const mistakes = useMistakes();
    const picked: Mistake[] = (mistakes.data ?? []).slice(0, MAX_LESSONS);
    const contents = useQueries({
        queries: picked.map((item) =>
            lessonContentQuery(item.courseId, item.lessonId),
        ),
    });
    const loading =
        mistakes.isLoading || contents.some((query) => query.isLoading);

    const items: ReviewItem[] = picked.flatMap((item, position) =>
        item.indices.flatMap((index) => {
            const exercise = contents[position]?.data?.exercises[index];

            return exercise ? [{ ...item, index, exercise }] : [];
        }),
    );

    return { items, loading, failed: mistakes.isError };
}
