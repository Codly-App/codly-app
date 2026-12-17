import { useQuery } from "@tanstack/react-query";
import type { SearchUser } from "@/components/friends/types";
import { api } from "@/lib/api";

export const USER_SEARCH_KEY = "user-search";

/** Busca pessoas pelo nome ou código. Só busca com 2 letras ou mais. */
export function useUserSearch(term: string) {
    const query = term.trim();

    return useQuery({
        queryKey: [USER_SEARCH_KEY, query],
        queryFn: async () =>
            (
                await api.get<SearchUser[]>("/users/search", {
                    params: { q: query },
                })
            ).data,
        enabled: query.length >= 2,
    });
}
