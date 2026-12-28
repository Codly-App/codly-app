// Envia as lições concluídas sem internet assim que a conexão volta, na ordem em que foram feitas.
import { useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useEffect } from "react";
import { useOnline } from "@/hooks/useOnline";
import { api } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { listPending, removePending } from "@/lib/pending-lessons";

const sending: { busy: boolean } = { busy: false };

async function send() {
    const userId = getCurrentUser()?.id;
    const mine = listPending().filter((item) => item.userId === userId);

    for (const item of mine) {
        const { courseId, lessonId, hits, total } = item;

        try {
            await api.post(
                `/me/courses/${courseId}/lessons/${lessonId}/complete`,
                { hits, total },
            );
        } catch (error) {
            const status = isAxiosError(error) ? error.response?.status : 0;

            if (!status || status >= 500 || status === 429) return false;
        }

        removePending(item);
    }

    return mine.length > 0;
}

export function usePendingLessons() {
    const online = useOnline();
    const client = useQueryClient();

    useEffect(() => {
        if (!online || sending.busy) return;

        sending.busy = true;
        send()
            .then((sent) => (sent ? client.invalidateQueries() : undefined))
            .finally(() => {
                sending.busy = false;
            });
    }, [online, client]);
}
