import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Course } from "@/components/courses/types";
import { COURSES_KEY } from "@/hooks/useCourses";
import { SUMMARY_KEY } from "@/hooks/useSummary";
import { api } from "@/lib/api";
import type { Achievement } from "@/types/summary";

interface CompleteLessonInput {
    courseId: string;
    lessonId: string;
}

export interface CompleteLessonResult {
    xpEarned: number;
    alreadyDone: boolean;
    lessonsDone: number;
    newAchievements: Achievement[];
}

export function useCompleteLesson() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({
            courseId,
            lessonId,
        }: CompleteLessonInput): Promise<CompleteLessonResult> => {
            const { data } = await api.post<Partial<CompleteLessonResult>>(
                `/me/courses/${courseId}/lessons/${lessonId}/complete`,
            );

            // A API antiga não devolve algumas partes: completa para não quebrar a tela
            return {
                xpEarned: data.xpEarned ?? 0,
                alreadyDone: data.alreadyDone ?? false,
                lessonsDone: data.lessonsDone ?? 0,
                newAchievements: data.newAchievements ?? [],
            };
        },
        onSuccess: (result, { courseId }) => {
            // A trilha avança na hora com o valor que a API devolveu
            if (result.lessonsDone > 0) {
                queryClient.setQueryData<Course[]>(COURSES_KEY, (courses) =>
                    courses?.map((course) =>
                        course.id === courseId
                            ? { ...course, lessonsDone: result.lessonsDone }
                            : course,
                    ),
                );
            }

            return Promise.all([
                queryClient.invalidateQueries({ queryKey: COURSES_KEY }),
                queryClient.invalidateQueries({ queryKey: SUMMARY_KEY }),
            ]);
        },
    });
}
