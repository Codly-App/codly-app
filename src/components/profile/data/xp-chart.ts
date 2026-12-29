// Agrupa o histórico de estudo por semana, para o gráfico de evolução de XP.
import type { HistoryEntry } from "@/components/history/types";

export interface XpChartPoint {
    label: string;
    xp: number;
}

const WEEKS = 10;

export function buildXpChart(entries: HistoryEntry[]): XpChartPoint[] {
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const weekOf = (date: Date) => {
        const diffDays = Math.floor(
            (today.getTime() - date.getTime()) / (24 * 60 * 60 * 1000),
        );

        return Math.floor(diffDays / 7);
    };
    const xpByWeek = new Map<number, number>();

    for (const entry of entries) {
        const week = weekOf(new Date(entry.completedAt));

        if (week < 0 || week >= WEEKS) continue;
        xpByWeek.set(week, (xpByWeek.get(week) ?? 0) + entry.xp);
    }

    const points: XpChartPoint[] = [];

    for (let week = WEEKS - 1; week >= 0; week -= 1) {
        const start = new Date(today);

        start.setDate(start.getDate() - week * 7 - 6);
        points.push({
            label: start.toLocaleDateString("pt-BR", {
                day: "numeric",
                month: "short",
            }),
            xp: xpByWeek.get(week) ?? 0,
        });
    }

    return points;
}
