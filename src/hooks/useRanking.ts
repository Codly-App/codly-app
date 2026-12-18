import { useQuery } from "@tanstack/react-query";
import type { Ranking, RankingScope } from "@/components/rank/types";
import { api } from "@/lib/api";

export function useRanking(scope: RankingScope) {
    return useQuery({
        queryKey: ["ranking", scope],
        queryFn: async () =>
            (await api.get<Ranking>("/ranking", { params: { scope } })).data,
    });
}
