// Lista do ranking, ou aviso quando ninguém aparece ainda.
import { FiAward } from "react-icons/fi";
import { RankRow } from "@/components/rank/components/RankRow";
import type { Ranking } from "@/components/rank/types";
import { EmptyState } from "@/components/ui/display/EmptyState";

interface RankListProps {
    readonly ranking: Ranking;
}

export function RankList({ ranking }: RankListProps) {
    if (ranking.entries.length === 0) {
        return (
            <EmptyState
                icon={<FiAward />}
                title="Ninguém no ranking ainda"
                description="Conclua lições para ganhar XP e aparecer aqui."
            />
        );
    }

    const meOutside =
        ranking.me && !ranking.entries.some((entry) => entry.isMe);

    return (
        <div className="flex flex-col gap-3">
            <ol className="flex flex-col gap-2">
                {ranking.entries.map((entry) => (
                    <RankRow key={entry.uid} entry={entry} />
                ))}
            </ol>
            {meOutside && ranking.me && (
                <>
                    <p className="text-center text-xs text-foreground/70">
                        Sua posição
                    </p>
                    <ol>
                        <RankRow entry={ranking.me} />
                    </ol>
                </>
            )}
        </div>
    );
}
