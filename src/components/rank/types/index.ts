export type RankingScope = "friends" | "all";

export interface RankingEntry {
    uid: string;
    name: string;
    avatarUrl: string | null;
    xp: number;
    rank: number;
    level: number;
    isMe: boolean;
}

export interface Ranking {
    scope: RankingScope;
    entries: RankingEntry[];
    /** A posição do próprio aluno (pode estar fora da lista, no ranking geral). */
    me: RankingEntry | null;
}
