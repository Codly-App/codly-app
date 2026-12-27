// Busca na API as duplas: sequência juntos e missão da semana com cada amigo.
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export interface Duo {
    friendId: string;
    name: string;
    avatarUrl: string | null;
    streak: number | null;
    studiedToday: boolean;
    friendStudiedToday: boolean | null;
    quest: {
        title: string;
        target: number;
        mine: number;
        theirs: number;
        completed: boolean;
        reward: number;
    };
}

export function useDuos() {
    return useQuery({
        queryKey: ["friends", "duos"],
        queryFn: async () => (await api.get<Duo[]>("/me/duos")).data,
    });
}
