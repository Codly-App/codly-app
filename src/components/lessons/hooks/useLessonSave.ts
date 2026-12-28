// Salva a lição concluída pela API. Sem internet, coloca na fila para enviar depois.
import { isAxiosError } from "axios";
import { useState } from "react";
import { useCompleteLesson } from "@/hooks/useCompleteLesson";
import { getCurrentUser } from "@/lib/auth";
import { addPending, type PendingLesson } from "@/lib/pending-lessons";

export function useLessonSave() {
    const complete = useCompleteLesson();
    const [queued, setQueued] = useState(false);

    function queue(lesson: Omit<PendingLesson, "userId">) {
        const userId = getCurrentUser()?.id;

        if (!userId) return;

        addPending({ ...lesson, userId });
        setQueued(true);
    }

    function save(lesson: Omit<PendingLesson, "userId">) {
        if (!navigator.onLine) {
            queue(lesson);
            return;
        }

        complete.mutate(lesson, {
            onError: (error) => {
                if (isAxiosError(error) && !error.response) queue(lesson);
            },
        });
    }

    return { complete, queued, save };
}
