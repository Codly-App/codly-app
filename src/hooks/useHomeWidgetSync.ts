// Mantém o widget do Android com os números mais recentes do resumo do aluno.
import { useEffect } from "react";
import { useSummary } from "@/hooks/useSummary";
import { hasHomeWidget, updateHomeWidget } from "@/lib/home-widget";

export function useHomeWidgetSync() {
    const { data } = useSummary(hasHomeWidget());

    useEffect(() => {
        if (!data) return;

        const course = data.courses[0];

        updateHomeWidget({
            streak: data.stats.streak,
            xp: data.stats.xp,
            level: data.stats.level,
            freezes: data.stats.streakFreezes ?? 0,
            earned: data.dailyGoal.earnedXp,
            target: data.dailyGoal.targetXp,
            course: course
                ? `${course.title}: ${course.lessonsDone}/${course.lessonsTotal}`
                : "",
        });
    }, [data]);
}
