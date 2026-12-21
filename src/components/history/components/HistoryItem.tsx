// Uma linha do histórico: nome da lição, curso, data, acertos e XP ganho.
import type { HistoryEntry } from "@/components/history/types";

interface HistoryItemProps {
    readonly entry: HistoryEntry;
    readonly title: string;
    readonly courseTitle: string;
}

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
});

export function HistoryItem({ entry, title, courseTitle }: HistoryItemProps) {
    const hits =
        entry.hits !== null && entry.total !== null
            ? ` · ${entry.hits} de ${entry.total} acertos`
            : "";

    return (
        <li className="flex items-center gap-3 rounded-2xl bg-surface p-4">
            <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-title">{title}</p>
                <p className="truncate text-xs text-foreground/70">
                    {courseTitle} ·{" "}
                    {dateFormat.format(new Date(entry.completedAt))}
                    {hits}
                </p>
            </div>
            <span className="shrink-0 font-bold text-primary-strong dark:text-title">
                +{entry.xp} XP
            </span>
        </li>
    );
}
