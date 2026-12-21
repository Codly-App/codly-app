// Mostra de onde veio o XP da lição: valor base, bônus por acertos e bônus da meta do dia.
import type { XpBreakdown as Breakdown } from "@/hooks/useCompleteLesson";

interface XpBreakdownProps {
    readonly breakdown: Breakdown;
}

export function XpBreakdown({ breakdown }: XpBreakdownProps) {
    const lines = [
        { label: "Lição concluída", value: breakdown.base },
        { label: "Bônus por acertos", value: breakdown.accuracy },
        { label: "Meta do dia batida", value: breakdown.dailyGoal },
    ].filter((line) => line.value !== 0);

    return (
        <ul className="flex w-full flex-col gap-1 text-sm text-foreground/70">
            {lines.map((line) => (
                <li key={line.label} className="flex justify-between">
                    <span>{line.label}</span>
                    <span className="font-semibold text-title">
                        {line.value > 0 ? "+" : ""}
                        {line.value} XP
                    </span>
                </li>
            ))}
        </ul>
    );
}
