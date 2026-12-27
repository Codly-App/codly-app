// Desafio de hoje e ranking, lidos da API, e o registro do acerto.
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SUMMARY_KEY } from "@/hooks/useSummary";
import { api } from "@/lib/api";

export interface DailyEntry {
    uid: string;
    name: string;
    avatarUrl: string | null;
    attempts: number;
    rank: number;
    isMe: boolean;
}

export interface Daily {
    day: string;
    index: number;
    solved: boolean;
    reward: number;
    ranking: DailyEntry[];
    me: DailyEntry | null;
}

const DAILY_KEY = ["daily"];

export function useDaily() {
    return useQuery({
        queryKey: DAILY_KEY,
        queryFn: async () => (await api.get<Daily>("/me/daily")).data,
        refetchOnMount: "always",
    });
}

export function useSolveDaily() {
    const client = useQueryClient();

    return useMutation({
        mutationFn: (result: { index: number; attempts: number }) =>
            api.post("/me/daily", result),
        onSuccess: () =>
            Promise.all([
                client.invalidateQueries({ queryKey: DAILY_KEY }),
                client.invalidateQueries({ queryKey: SUMMARY_KEY }),
                client.invalidateQueries({ queryKey: ["ranking"] }),
            ]),
    });
}
