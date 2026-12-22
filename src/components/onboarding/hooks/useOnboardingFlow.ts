// Guarda as escolhas do primeiro acesso e salva tudo no final.
// Controla o passo atual e a navegação entre os passos.
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCourses } from "@/hooks/useCourses";
import { useSetEnrollment } from "@/hooks/useSetEnrollment";
import { useUpdateSettings } from "@/hooks/useUpdateSettings";
import { apiErrorMessage } from "@/lib/api-error";
import type {
    DailyGoalXp,
    OnboardingExperience,
    OnboardingGoal,
} from "@/types/settings";

export const ONBOARDING_STEPS = 4;
const COURSE_STEP = 2;

export function useOnboardingFlow() {
    const router = useRouter();
    const { data: courses = [], isLoading } = useCourses();
    const enroll = useSetEnrollment();
    const settings = useUpdateSettings();

    const [step, setStep] = useState(0);
    const [goal, setGoal] = useState<OnboardingGoal>("career");
    const [experience, setExperience] = useState<OnboardingExperience>("none");
    const [courseId, setCourseId] = useState<string | null>(null);
    const [dailyGoal, setDailyGoal] = useState<DailyGoalXp>(50);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    async function finish() {
        setSaving(true);
        setError("");

        try {
            await settings.mutateAsync({
                onboarding: { completed: true, goal, experience },
                preferences: { dailyGoalXp: dailyGoal },
            });

            const chosen = courses.find((course) => course.id === courseId);

            if (courseId && !chosen?.enrolled) {
                await enroll
                    .mutateAsync({ courseId, enrolled: true })
                    .catch(() => undefined);
            }

            router.replace("/");
        } catch (err) {
            setError(
                apiErrorMessage(err, "Não foi possível salvar suas escolhas."),
            );
            setSaving(false);
        }
    }

    return {
        step,
        setStep,
        goal,
        setGoal,
        experience,
        setExperience,
        courseId,
        setCourseId,
        dailyGoal,
        setDailyGoal,
        courses,
        isLoading,
        error,
        saving,
        isLast: step === ONBOARDING_STEPS - 1,
        canContinue: step !== COURSE_STEP || courseId !== null,
        finish,
    };
}
