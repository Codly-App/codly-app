// Tela inicial: junta o cabeçalho, a meta do dia, o cartão de continuar e os cursos.
"use client";

import { ContinueCard } from "@/components/home/sections/ContinueCard";
import { CourseList } from "@/components/home/sections/CourseList";
import { DailyGoalCard } from "@/components/home/sections/DailyGoalCard";
import { FreezeNote } from "@/components/home/sections/FreezeNote";
import { HomeHeader } from "@/components/home/sections/HomeHeader";
import { PracticeSection } from "@/components/home/sections/PracticeSection";
import { AppShell } from "@/components/ui/navigation/AppShell";
import { useOnboardingRedirect } from "@/hooks/useOnboardingRedirect";
import { useSummary } from "@/hooks/useSummary";

export function HomeMain() {
    const { data, isLoading, isError } = useSummary();

    useOnboardingRedirect();
    const [current] = data?.courses ?? [];

    return (
        <AppShell>
            <HomeHeader stats={data?.stats} />

            {isLoading && (
                <output className="block text-sm text-foreground/70">
                    Carregando seu progresso...
                </output>
            )}

            {isError && (
                <p role="alert" className="text-sm text-danger">
                    Não foi possível carregar seu progresso. Tente de novo em
                    instantes.
                </p>
            )}

            {data && <DailyGoalCard goal={data.dailyGoal} />}
            {data?.stats.streakFreezes !== undefined && (
                <FreezeNote freezes={data.stats.streakFreezes} />
            )}
            {current && <ContinueCard course={current} />}
            <PracticeSection />
            {data && <CourseList courses={data.courses} />}
        </AppShell>
    );
}
