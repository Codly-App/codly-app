// Um quadradinho do mapa de calor: a cor mostra se houve estudo e quanto XP no dia.
import clsx from "clsx";
import type { HeatmapCellData } from "@/components/profile/data/heatmap";

const LEVEL_CLASSES = [
    "bg-background",
    "bg-primary/25",
    "bg-primary/50",
    "bg-primary/75",
    "bg-primary",
];

interface HeatmapCellProps {
    readonly cell: HeatmapCellData;
}

export function HeatmapCell({ cell }: HeatmapCellProps) {
    const label = new Date(`${cell.date}T00:00:00`).toLocaleDateString(
        "pt-BR",
        { day: "numeric", month: "short" },
    );

    return (
        <span
            title={cell.xp > 0 ? `${label}: ${cell.xp} XP` : label}
            className={clsx(
                "size-3 rounded-sm md:size-3.5",
                LEVEL_CLASSES[cell.level],
            )}
            style={{ gridRow: cell.weekday + 1, gridColumn: cell.week + 1 }}
        />
    );
}
