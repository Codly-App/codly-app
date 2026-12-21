// Ações de amizade: enviar, aceitar, recusar e desfazer.
// Depois de cada ação, atualiza amigos, busca, ranking e conquistas.
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FRIENDS_KEY } from "@/hooks/useFriends";
import { SUMMARY_KEY } from "@/hooks/useSummary";
import { USER_SEARCH_KEY } from "@/hooks/useUserSearch";
import { api } from "@/lib/api";

export type FriendAction = "request" | "accept" | "decline" | "remove";

interface FriendActionInput {
    action: FriendAction;
    uid: string;
}

async function run({ action, uid }: FriendActionInput) {
    if (action === "request") {
        await api.post("/friends/requests", { uid });
    } else if (action === "accept") {
        await api.post(`/friends/requests/${uid}/accept`);
    } else if (action === "decline") {
        await api.post(`/friends/requests/${uid}/decline`);
    } else {
        await api.delete(`/friends/${uid}`);
    }
}

export function useFriendActions() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: run,
        onSuccess: () =>
            Promise.all([
                queryClient.invalidateQueries({ queryKey: FRIENDS_KEY }),
                queryClient.invalidateQueries({ queryKey: [USER_SEARCH_KEY] }),
                queryClient.invalidateQueries({ queryKey: ["ranking"] }),
                queryClient.invalidateQueries({ queryKey: SUMMARY_KEY }),
            ]),
    });
}
