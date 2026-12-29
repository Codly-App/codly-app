// Mapa de calor do perfil: mostra os dias estudados e o XP de cada dia, como um histórico visual.

import type { HistoryEntry } from "@/components/history/types";
import { HeatmapCell } from "@/components/profile/components/HeatmapCell";
import { buildHeatmap } from "@/components/profile/data/heatmap";

interface ProfileHeatmapProps {
    readonly entries: HistoryEntry[];
}

export function ProfileHeatmap({ entries }: ProfileHeatmapProps) {
    const { cells, weeks, daysStudied, totalXp } = buildHeatmap(entries);

    return (
        <section className="flex flex-col gap-3 rounded-2xl bg-surface p-4">
            <div className="flex items-center justify-between">
                <h2 className="font-semibold text-title">Mapa de estudo</h2>
                <span className="text-sm text-foreground/70">
                    {daysStudied} dias · {totalXp} XP
                </span>
            </div>
            <div
                className="grid grid-rows-7 gap-1 overflow-x-auto pb-1"
                style={{
                    gridTemplateColumns: `repeat(${weeks}, minmax(0.75rem, 1fr))`,
                }}
            >
                {cells.map((cell) => (
                    <HeatmapCell key={cell.date} cell={cell} />
                ))}
            </div>
            <p className="text-xs text-foreground/70">
                Últimas {weeks} semanas. Quanto mais forte a cor, mais XP no
                dia.
            </p>
        </section>
    );
}
