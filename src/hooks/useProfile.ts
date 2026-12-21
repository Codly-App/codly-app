// Busca na API o nome e a foto do usuário.
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export interface ApiProfile {
    id: string;
    name: string;
    email: string;
    photoURL: string;
    tema: string;
    metaDiaria: number;
}

export const PROFILE_KEY = ["profile"];

export function useProfile() {
    return useQuery({
        queryKey: PROFILE_KEY,
        queryFn: async () => (await api.get<ApiProfile>("/me")).data,
    });
}
