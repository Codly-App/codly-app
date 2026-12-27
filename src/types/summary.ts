// Define o formato do resumo do aluno: XP, nível, sequência, meta do dia, cursos e conquistas.
// É o que a API devolve em /me/summary.
export type SummaryPlan = "free" | "pro";

export interface UserStats {
    xp: number;
    streak: number;
    streakFreezes?: number;
    level: number;
    weeklyXp: number;
    levelXp: number;
    nextLevelXp: number;
}

export interface DailyGoal {
    earnedXp: number;
    targetXp: number;
}

export interface SummaryCourse {
    id: string;
    title: string;
    iconKey: string;
    lessonsDone: number;
    lessonsTotal: number;
}

export interface Achievement {
    id: string;
    title: string;
    description: string;
}

export interface AchievementStatus extends Achievement {
    unlocked: boolean;
}

export interface UserSummary {
    plan: SummaryPlan;
    stats: UserStats;
    dailyGoal: DailyGoal;
    achievements: AchievementStatus[];
    courses: SummaryCourse[];
}
