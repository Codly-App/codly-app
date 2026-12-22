// Barra de progresso da lição, com o número do exercício e o botão de rever a explicação.
import { TheoryDialog } from "@/components/lessons/components/TheoryDialog";
import type { TheoryPage } from "@/components/lessons/types";
import { ProgressBar } from "@/components/ui/display/ProgressBar";

interface LessonProgressProps {
    readonly value: number;
    readonly step?: string;
    readonly theory?: TheoryPage[];
}

export function LessonProgress({ value, step, theory }: LessonProgressProps) {
    return (
        <div className="flex flex-col gap-2">
            <ProgressBar value={value} label="Progresso da lição" />
            {step && (
                <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-foreground/70">
                        {step}
                    </p>
                    {theory && <TheoryDialog pages={theory} />}
                </div>
            )}
        </div>
    );
}
