// Busca na API o histórico de estudo do aluno (lições concluídas, da mais recente à mais antiga).
import { useQuery } from "@tanstack/react-query";
import type { HistoryEntry } from "@/components/history/types";
import { api } from "@/lib/api";

export const HISTORY_KEY = ["history"];

export function useHistory() {
    return useQuery({
        queryKey: HISTORY_KEY,
        queryFn: async () =>
            (
                await api.get<HistoryEntry[]>("/me/history", {
                    params: { limit: 100 },
                })
            ).data,
    });
}
