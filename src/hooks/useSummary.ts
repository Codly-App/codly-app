// Busca na API o resumo do aluno: XP, nível, sequência e meta do dia.
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { UserSummary } from "@/types/summary";

export const SUMMARY_KEY = ["summary"];

export function useSummary(enabled = true) {
    return useQuery({
        queryKey: SUMMARY_KEY,
        enabled,
        queryFn: async () => (await api.get<UserSummary>("/me/summary")).data,
    });
}
