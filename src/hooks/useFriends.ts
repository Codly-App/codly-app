// Busca na API a lista de amigos e os pedidos de amizade.
import { useQuery } from "@tanstack/react-query";
import type { FriendsData } from "@/components/friends/types";
import { api } from "@/lib/api";

export const FRIENDS_KEY = ["friends"];

export function useFriends() {
    return useQuery({
        queryKey: FRIENDS_KEY,
        queryFn: async () => (await api.get<FriendsData>("/friends")).data,
    });
}
