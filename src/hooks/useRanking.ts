// Busca o ranking na API, de amigos ou geral, da semana ou de sempre.
import { useQuery } from "@tanstack/react-query";
import type {
    Ranking,
    RankingPeriod,
    RankingScope,
} from "@/components/rank/types";
import { api } from "@/lib/api";

export function useRanking(scope: RankingScope, period: RankingPeriod) {
    return useQuery({
        queryKey: ["ranking", scope, period],
        queryFn: async () =>
            (await api.get<Ranking>("/ranking", { params: { scope, period } }))
                .data,
    });
}
