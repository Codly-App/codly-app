// Avisa a API que o aluno concluiu uma lição, enviando as respostas.
// Depois atualiza a trilha, o resumo, o ranking e os amigos com o XP novo.
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Course } from "@/components/courses/types";
import type { Answer } from "@/components/lessons/types";
import { COURSES_KEY } from "@/hooks/useCourses";
import { HISTORY_KEY } from "@/hooks/useHistory";
import { SUMMARY_KEY } from "@/hooks/useSummary";
import { api } from "@/lib/api";
import type { Achievement } from "@/types/summary";

interface CompleteLessonInput {
    courseId: string;
    lessonId: string;
    answers: Answer[];
}

export interface XpBreakdown {
    base: number;
    accuracy: number;
    dailyGoal: number;
}

export interface CompleteLessonResult {
    xpEarned: number;
    alreadyDone: boolean;
    lessonsDone: number;
    newAchievements: Achievement[];
    breakdown: XpBreakdown;
    level: number;
    leveledUp: boolean;
    dailyGoalReached: boolean;
}

export function useCompleteLesson() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({
            courseId,
            lessonId,
            answers,
        }: CompleteLessonInput): Promise<CompleteLessonResult> => {
            const { data } = await api.post<Partial<CompleteLessonResult>>(
                `/me/courses/${courseId}/lessons/${lessonId}/complete`,
                { answers },
            );

            return {
                xpEarned: data.xpEarned ?? 0,
                alreadyDone: data.alreadyDone ?? false,
                lessonsDone: data.lessonsDone ?? 0,
                newAchievements: data.newAchievements ?? [],
                breakdown: data.breakdown ?? {
                    base: data.xpEarned ?? 0,
                    accuracy: 0,
                    dailyGoal: 0,
                },
                level: data.level ?? 0,
                leveledUp: data.leveledUp ?? false,
                dailyGoalReached: data.dailyGoalReached ?? false,
            };
        },
        onSuccess: (result, { courseId }) => {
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
                queryClient.invalidateQueries({ queryKey: ["ranking"] }),
                queryClient.invalidateQueries({ queryKey: HISTORY_KEY }),
                queryClient.invalidateQueries({ queryKey: ["friends"] }),
            ]);
        },
    });
}
