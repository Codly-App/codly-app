// Monta a revisão do dia: lições concluídas que a API mandou rever, com dois exercícios de cada.
import { useQueries, useQuery } from "@tanstack/react-query";
import type { ReviewItem } from "@/components/review/hooks/useReviewQueue";
import { lessonContentQuery } from "@/hooks/useLessonContent";
import { api } from "@/lib/api";

const PER_LESSON = 2;
const DAY_MS = 24 * 60 * 60 * 1000;

interface Due {
    courseId: string;
    lessonId: string;
}

export function useSpacedQueue() {
    const due = useQuery({
        queryKey: ["reviews"],
        queryFn: async () => (await api.get<Due[]>("/me/reviews")).data,
        refetchOnMount: "always",
        refetchOnWindowFocus: false,
    });
    const contents = useQueries({
        queries: (due.data ?? []).map((item) =>
            lessonContentQuery(item.courseId, item.lessonId),
        ),
    });
    const loading = due.isFetching || contents.some((query) => query.isLoading);
    const today = Math.floor(Date.now() / DAY_MS);

    const items: ReviewItem[] = (due.data ?? []).flatMap((item, position) => {
        const exercises = contents[position]?.data?.exercises ?? [];
        const amount = Math.min(PER_LESSON, exercises.length);

        return Array.from({ length: amount }, (_, offset) => {
            const index = (today + offset) % exercises.length;

            return { ...item, index, exercise: exercises[index] };
        });
    });

    return { items, loading, failed: due.isError };
}

export function saveReview(item: Due, correct: boolean) {
    api.post(`/me/reviews/${item.courseId}/${item.lessonId}`, {
        correct,
    }).catch(() => undefined);
}
