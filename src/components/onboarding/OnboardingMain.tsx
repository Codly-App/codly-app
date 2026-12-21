// Tela do primeiro acesso: passo a passo para escolher objetivo, curso e meta.
"use client";

import {
    DAILY_GOAL_CHOICES,
    EXPERIENCE_CHOICES,
    GOAL_CHOICES,
} from "@/components/onboarding/data/options";
import {
    ONBOARDING_STEPS,
    useOnboardingFlow,
} from "@/components/onboarding/hooks/useOnboardingFlow";
import { CourseStep } from "@/components/onboarding/sections/CourseStep";
import { OnboardingActions } from "@/components/onboarding/sections/OnboardingActions";
import { OptionStep } from "@/components/onboarding/sections/OptionStep";
import { ProgressBar } from "@/components/ui/display/ProgressBar";

export function OnboardingMain() {
    const flow = useOnboardingFlow();
    const { step } = flow;

    return (
        <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-6 px-4 pt-[calc(env(safe-area-inset-top)+1.5rem)] pb-10 md:max-w-xl">
            <header className="flex flex-col gap-2">
                <p className="text-sm font-medium text-foreground/70">
                    Passo {step + 1} de {ONBOARDING_STEPS}
                </p>
                <ProgressBar
                    value={((step + 1) / ONBOARDING_STEPS) * 100}
                    label="Progresso do primeiro acesso"
                />
            </header>

            {step === 0 && (
                <OptionStep
                    title="Qual é o seu objetivo?"
                    options={GOAL_CHOICES}
                    value={flow.goal}
                    onChange={flow.setGoal}
                />
            )}
            {step === 1 && (
                <OptionStep
                    title="Qual é a sua experiência?"
                    options={EXPERIENCE_CHOICES}
                    value={flow.experience}
                    onChange={flow.setExperience}
                />
            )}
            {step === 2 && flow.isLoading && (
                <output className="block text-sm text-foreground/70">
                    Carregando os cursos...
                </output>
            )}
            {step === 2 && !flow.isLoading && (
                <CourseStep
                    courses={flow.courses}
                    value={flow.courseId}
                    onChange={flow.setCourseId}
                />
            )}
            {step === 3 && (
                <OptionStep
                    title="Quanto você quer estudar por dia?"
                    options={DAILY_GOAL_CHOICES}
                    value={flow.dailyGoal}
                    onChange={flow.setDailyGoal}
                />
            )}

            <OnboardingActions
                step={step}
                isLast={flow.isLast}
                canContinue={flow.canContinue}
                saving={flow.saving}
                error={flow.error}
                onBack={() => flow.setStep(step - 1)}
                onNext={() => flow.setStep(step + 1)}
                onFinish={flow.finish}
            />
        </main>
    );
}
