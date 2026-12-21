// Define o formato do ranking: cada pessoa da lista, o período e o tipo de ranking.
// São só descrições do que a API devolve.
export type RankingScope = "friends" | "all";

export type RankingPeriod = "week" | "total";

export interface RankingEntry {
    uid: string;
    name: string;
    avatarUrl: string | null;
    xp: number;
    totalXp: number;
    rank: number;
    level: number;
    isMe: boolean;
}

export interface Ranking {
    scope: RankingScope;
    period: RankingPeriod;
    entries: RankingEntry[];
    me: RankingEntry | null;
}
