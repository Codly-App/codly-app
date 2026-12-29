// Mapa de calor do perfil: mostra os dias estudados e o XP de cada dia, como um histórico visual.
"use client";

import { useState } from "react";
import type { HistoryEntry } from "@/components/history/types";
import { HeatmapCell } from "@/components/profile/components/HeatmapCell";
import {
    buildHeatmap,
    formatCellDate,
    type HeatmapCellData,
} from "@/components/profile/data/heatmap";

const WEEKDAY_LABELS = ["Dom", "", "Ter", "", "Qui", "", "Sáb"];

interface ProfileHeatmapProps {
    readonly entries: HistoryEntry[];
}

export function ProfileHeatmap({ entries }: ProfileHeatmapProps) {
    const { cells, weeks, monthLabels, daysStudied, totalXp } =
        buildHeatmap(entries);
    const [selected, setSelected] = useState<HeatmapCellData | null>(null);
    const columns = `repeat(${weeks}, minmax(0.85rem, 1fr))`;

    return (
        <section className="flex flex-col gap-3 rounded-2xl bg-surface p-4">
            <div className="flex items-center justify-between">
                <h2 className="font-semibold text-title">Mapa de estudo</h2>
                <span className="text-sm text-foreground/70">
                    {daysStudied} dias · {totalXp} XP
                </span>
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-1">
                <div className="grid grid-rows-7 gap-1 pt-4 text-[10px] text-foreground/60">
                    {WEEKDAY_LABELS.map((label, index) => (
                        <span
                            // biome-ignore lint/suspicious/noArrayIndexKey: ordem fixa de dias da semana
                            key={index}
                            className="flex h-3.5 items-center md:h-4"
                        >
                            {label}
                        </span>
                    ))}
                </div>
                <div className="flex flex-col gap-1">
                    <div
                        className="grid text-[10px] text-foreground/60"
                        style={{ gridTemplateColumns: columns }}
                    >
                        {Array.from({ length: weeks }, (_, week) => (
                            <span
                                // biome-ignore lint/suspicious/noArrayIndexKey: a semana é a própria coluna, não reordena
                                key={week}
                                className="h-3 truncate"
                            >
                                {monthLabels[week] ?? ""}
                            </span>
                        ))}
                    </div>
                    <div
                        className="grid grid-rows-7 gap-1"
                        style={{ gridTemplateColumns: columns }}
                    >
                        {cells.map((cell) => (
                            <HeatmapCell
                                key={cell.date}
                                cell={cell}
                                selected={selected?.date === cell.date}
                                onSelect={setSelected}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <p className="text-xs text-foreground/70">
                {selected
                    ? `${formatCellDate(selected.date)}: ${selected.xp} XP`
                    : "Toque num dia para ver a data e o XP."}
            </p>
        </section>
    );
}
