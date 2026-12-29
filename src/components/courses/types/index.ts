// Formato dos dados dos cursos: plano, motivo do bloqueio e o curso em si.
export type CoursePlan = "free" | "pro";

export type LockReason = "plan" | "limit";

export type CoursesTab = "mine" | "explore";

export interface Course {
    id: string;
    title: string;
    description: string;
    iconKey: string;
    version: string;
    lessonsTotal: number;
    lessonsDone: number;
    enrolled: boolean;
    requiredPlan: CoursePlan;
    lockReason: LockReason | null;
}
