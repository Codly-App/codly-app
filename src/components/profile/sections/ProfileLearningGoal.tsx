// Cartão do perfil com as escolhas do primeiro acesso: objetivo, experiência e meta diária.
// Só aparece depois que o primeiro acesso foi concluído e salvo na conta.
import {
    DAILY_GOAL_CHOICES,
    EXPERIENCE_CHOICES,
    GOAL_CHOICES,
} from "@/components/onboarding/data/options";
import type { UserSettings } from "@/types/settings";

interface ProfileLearningGoalProps {
    readonly settings: UserSettings;
}

export function ProfileLearningGoal({ settings }: ProfileLearningGoalProps) {
    const { onboarding, preferences } = settings;
    const rows = [
        {
            label: "Objetivo",
            value: GOAL_CHOICES.find((item) => item.value === onboarding.goal)
                ?.label,
        },
        {
            label: "Experiência",
            value: EXPERIENCE_CHOICES.find(
                (item) => item.value === onboarding.experience,
            )?.label,
        },
        {
            label: "Meta diária",
            value: DAILY_GOAL_CHOICES.find(
                (item) => item.value === preferences.dailyGoalXp,
            )?.label,
        },
    ];

    return (
        <section className="flex flex-col gap-2 rounded-2xl bg-surface p-4">
            <h2 className="font-bold text-title">Meu aprendizado</h2>
            <dl className="flex flex-col gap-2 text-sm">
                {rows.map((row) => (
                    <div key={row.label}>
                        <dt className="text-xs text-foreground/70">
                            {row.label}
                        </dt>
                        <dd className="font-semibold text-foreground">
                            {row.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
