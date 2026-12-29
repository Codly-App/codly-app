// Agrupa o histórico de estudo por dia, para o mapa de calor do perfil.
import type { HistoryEntry } from "@/components/history/types";

export interface HeatmapCellData {
    date: string;
    xp: number;
    level: 0 | 1 | 2 | 3 | 4;
    weekday: number;
    week: number;
}

const WEEKS = 18;
const dayKey = new Intl.DateTimeFormat("en-CA");
const monthKey = new Intl.DateTimeFormat("pt-BR", { month: "short" });

export function formatCellDate(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long",
    });
}

export function buildHeatmap(entries: HistoryEntry[]) {
    const xpByDay = new Map<string, number>();

    for (const entry of entries) {
        const key = dayKey.format(new Date(entry.completedAt));

        xpByDay.set(key, (xpByDay.get(key) ?? 0) + entry.xp);
    }

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const raw = Array.from({ length: WEEKS * 7 }, (_, i) => {
        const date = new Date(today);

        date.setDate(date.getDate() - (WEEKS * 7 - 1 - i));
        const key = dayKey.format(date);

        return { date: key, xp: xpByDay.get(key) ?? 0, weekday: date.getDay() };
    });
    const maxXp = Math.max(1, ...raw.map((day) => day.xp));
    let week = 0;
    let lastMonth = -1;
    const monthLabels: Record<number, string> = {};
    const cells: HeatmapCellData[] = raw.map((day, index) => {
        if (index > 0 && day.weekday === 0) week += 1;

        const month = new Date(`${day.date}T00:00:00`).getMonth();

        if (month !== lastMonth) {
            monthLabels[week] = monthKey.format(
                new Date(`${day.date}T00:00:00`),
            );
            lastMonth = month;
        }

        return {
            ...day,
            week,
            level:
                day.xp === 0
                    ? 0
                    : (Math.ceil(
                          (day.xp / maxXp) * 4,
                      ) as HeatmapCellData["level"]),
        };
    });

    return {
        cells,
        weeks: week + 1,
        monthLabels,
        daysStudied: raw.filter((day) => day.xp > 0).length,
        totalXp: raw.reduce((sum, day) => sum + day.xp, 0),
    };
}
