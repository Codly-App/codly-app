// Busca na API o texto e os exercícios de uma lição, que só chegam a quem pode fazê-la.
// Se a API estiver fora do ar ou não tiver o conteúdo, usa a cópia que vem junto com o app (só cursos grátis).
import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { LESSONS } from "@/components/lessons/data/lessons";
import { lessonSchema } from "@/components/lessons/schemas/lesson-schema";
import type { LessonContent } from "@/components/lessons/types";
import { api } from "@/lib/api";

const REFUSED = [401, 403];

export function lessonContentQuery(courseId: string, lessonId: string) {
    return {
        queryKey: ["lesson-content", courseId, lessonId],
        networkMode: "always" as const,
        staleTime: Number.POSITIVE_INFINITY,
        refetchOnWindowFocus: false,
        queryFn: async (): Promise<LessonContent> => {
            try {
                const { data } = await api.get(
                    `/me/courses/${courseId}/lessons/${lessonId}`,
                );

                return lessonSchema.parse(data);
            } catch (error) {
                const status = isAxiosError(error)
                    ? error.response?.status
                    : undefined;
                const fallback = LESSONS[courseId]?.[lessonId];

                if (!fallback || (status && REFUSED.includes(status))) {
                    throw error;
                }

                return fallback;
            }
        },
    };
}

export function useLessonContent(
    courseId: string,
    lessonId: string,
    enabled: boolean,
) {
    return useQuery({ ...lessonContentQuery(courseId, lessonId), enabled });
}
