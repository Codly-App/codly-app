// Gráfico de barras com o XP ganho a cada semana, para ver se o ritmo subiu ou caiu.
import clsx from "clsx";
import type { HistoryEntry } from "@/components/history/types";
import { buildXpChart } from "@/components/profile/data/xp-chart";

interface ProfileXpChartProps {
    readonly entries: HistoryEntry[];
}

export function ProfileXpChart({ entries }: ProfileXpChartProps) {
    const points = buildXpChart(entries);
    const maxXp = Math.max(1, ...points.map((point) => point.xp));

    return (
        <section className="flex flex-col gap-3 rounded-2xl bg-surface p-4">
            <h2 className="font-semibold text-title">Evolução de XP</h2>
            <div className="flex h-28 items-end gap-1.5">
                {points.map((point, index) => (
                    <div
                        key={point.label}
                        title={`${point.label}: ${point.xp} XP`}
                        className={clsx(
                            "flex-1 rounded-t-md",
                            index === points.length - 1
                                ? "bg-primary"
                                : "bg-primary/35",
                        )}
                        style={{
                            height: `${Math.max(4, (point.xp / maxXp) * 100)}%`,
                        }}
                    />
                ))}
            </div>
            <div className="flex justify-between text-xs text-foreground/70">
                <span>Semana de {points[0]?.label}</span>
                <span>Esta semana</span>
            </div>
        </section>
    );
}
