// Ranking de quem já resolveu o desafio de hoje.
import { DailyRow } from "@/components/daily/components/DailyRow";
import type { Daily } from "@/components/daily/hooks/useDaily";

interface DailyRankingProps {
    readonly daily: Daily;
}

export function DailyRanking({ daily }: DailyRankingProps) {
    return (
        <section className="flex flex-col gap-3">
            <h2 className="font-bold text-title">Ranking de hoje</h2>
            {daily.ranking.length === 0 ? (
                <p className="text-sm text-foreground/70">
                    Ninguém resolveu ainda. Seja a primeira pessoa.
                </p>
            ) : (
                <ol className="flex flex-col gap-2">
                    {daily.ranking.map((entry) => (
                        <DailyRow key={entry.uid} entry={entry} />
                    ))}
                </ol>
            )}
        </section>
    );
}
