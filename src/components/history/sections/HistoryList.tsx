// Lista do histórico de estudo. Mostra a mensagem de vazio quando o aluno ainda não concluiu nada.
import { FiClock } from "react-icons/fi";
import { HistoryItem } from "@/components/history/components/HistoryItem";
import { lessonTitleOf } from "@/components/history/data/lesson-title";
import type { HistoryEntry } from "@/components/history/types";
import { EmptyState } from "@/components/ui/display/EmptyState";

interface HistoryListProps {
    readonly entries: HistoryEntry[];
    readonly courseTitles: Record<string, string>;
}

export function HistoryList({ entries, courseTitles }: HistoryListProps) {
    if (entries.length === 0) {
        return (
            <EmptyState
                icon={<FiClock />}
                title="Nada por aqui ainda"
                description="Conclua uma lição e ela aparece no seu histórico."
            />
        );
    }

    return (
        <ul className="flex flex-col gap-3 md:grid md:grid-cols-2">
            {entries.map((entry) => (
                <HistoryItem
                    key={`${entry.courseId}-${entry.lessonId}`}
                    entry={entry}
                    title={lessonTitleOf(entry.courseId, entry.lessonId)}
                    courseTitle={courseTitles[entry.courseId] ?? entry.courseId}
                />
            ))}
        </ul>
    );
}
