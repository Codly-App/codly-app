// Um quadradinho do mapa de calor: a cor mostra se houve estudo, e toque mostra o dia e o XP.
import clsx from "clsx";
import type { HeatmapCellData } from "@/components/profile/data/heatmap";
import { formatCellDate } from "@/components/profile/data/heatmap";

const LEVEL_CLASSES = [
    "bg-background",
    "bg-primary/25",
    "bg-primary/50",
    "bg-primary/75",
    "bg-primary",
];

interface HeatmapCellProps {
    readonly cell: HeatmapCellData;
    readonly selected: boolean;
    readonly onSelect: (cell: HeatmapCellData) => void;
}

export function HeatmapCell({ cell, selected, onSelect }: HeatmapCellProps) {
    const label = `${formatCellDate(cell.date)}: ${cell.xp} XP`;

    return (
        <button
            type="button"
            title={label}
            aria-label={label}
            onClick={() => onSelect(cell)}
            className={clsx(
                "size-3.5 rounded-sm transition md:size-4",
                LEVEL_CLASSES[cell.level],
                selected &&
                    "ring-2 ring-title ring-offset-1 ring-offset-surface",
            )}
            style={{ gridRow: cell.weekday + 1, gridColumn: cell.week + 1 }}
        />
    );
}
